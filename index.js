import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentUserId = 1;

async function getUsers() {
  const users = await db.query("select * from users");
  return users.rows;
}

async function checkVisisted(user_id) {
  const result = await db.query("SELECT country_code FROM visited_countries where user_id = $1", [user_id]);
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

app.get("/", async (req, res) => {
  const countries = await checkVisisted(currentUserId);
  const users = await getUsers();
  res.render("index.ejs", {
    countries: countries,
    total: countries.length,
    users: users,
    color: users.find(user => user.id === currentUserId).color,
  });
});

app.post("/user", async (req, res) => {
  const user_id = req.body.user;
  const add = req.body.add;
  currentUserId = parseInt(user_id);
  if (add) {  
    res.render("new.ejs");
  } else {
    const countries = await checkVisisted(currentUserId);
    const users = await getUsers();
    res.render("index.ejs", {
      countries: countries,
      total: countries.length,
      users: users,
      color: users.find(user => user.id === currentUserId).color,
    });
  }
});

app.post("/new", async (req, res) => {
  const user_name = req.body.name;
  const user_color = req.body.color;
  await db.query("insert into users (name, color) values ($1, $2)", 
    [user_name, user_color]
  )
  currentUserId = await db.query("select id from users where name = $1", [user_name]);
  const countries = await checkVisisted(currentUserId.rows[0].id);
  const users = await getUsers();
  res.render("index.ejs", {
    countries: countries,
    total: countries.length,
    users: users,
    color: users.find(user => user.id === currentUserId.rows[0].id).color,
  });
});

app.post("/add", async (req, res) => {
  console.log(currentUserId);
  const input = req.body["country"];
  if (input) {
    try {
    const result = await db.query(
      "SELECT country_code FROM countries_ay WHERE LOWER(country_name) LIKE '%' || $1 || '%';",
      [input.toLowerCase()]
    );

    const data = result.rows;
  
    try {
      for (let i=0; i<data.length; i++) {
        await db.query(
        "INSERT INTO visited_countries (country_code, user_id) VALUES ($1, $2)",
        [data[i].country_code, currentUserId]
      );
      }
      res.redirect("/");
    } catch (err) {
      console.log(err);
    }
  } catch (err) {
    console.log(err);
  }
  } else {
    res.send("Haha gotcha, no inputs with '' accepted")
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
