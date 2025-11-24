CREATE TABLE users(
id SERIAL PRIMARY KEY,
name VARCHAR(15) UNIQUE NOT NULL,
color VARCHAR(15)
);

--Inserting names initially so that the app doesnt crash at the start--
INSERT INTO users (name, color)
VALUES ('PHOENIX', 'hotpink'), ('MAVERICK', 'peachpuff');

CREATE TABLE visited_countries(
id SERIAL PRIMARY KEY,
country_code CHAR(2) NOT NULL,
user_id INTEGER REFERENCES users(id)
);

--Import the data from countries.csv into this table after creation--
CREATE TABLE countries(
  id SERIAL PRIMARY KEY,
  country_code CHAR(2) NOT NULL,
  country_name VARCHAR(50) NOT NULL
);