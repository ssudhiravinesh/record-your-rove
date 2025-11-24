# Family Travel Tracker

## Overview
This project is a web-based application designed to help families track the countries they have visited. It features an interactive world map that highlights visited locations for each family member. The application allows users to switch between different profiles, add new family members, and input countries they have traveled to, which are then persisted in a PostgreSQL database.

## Features
-   **User Profiles**: Support for multiple family members with distinct colors.
-   **Interactive Map**: Visual representation of visited countries on a world map.
-   **Country Tracking**: Users can input country names to add them to their visited list.
-   **Data Persistence**: All data is stored in a relational database.

## Technologies Used
-   **Backend**: Node.js, Express.js
-   **Database**: PostgreSQL
-   **Frontend**: EJS (Embedded JavaScript templating), CSS, SVG
-   **Dependencies**: body-parser, pg, dotenv

## Installation and Setup

### Prerequisites
Ensure that you have Node.js and PostgreSQL installed on your machine.

### Database Setup
1.  Open your PostgreSQL client.
2.  Create a new database named `world`.
3.  Execute the SQL commands found in `queries.sql` to create the necessary tables (`users`, `visited_countries`, `countries`). Change the default names used in the INSERT command in `queries.sql` to your own names. 
4.  Import the country data (e.g., from a `countries.csv` file) into the `countries` table to ensure country codes can be looked up by name.

### Application Setup
1.  Clone this repository to your local machine.
2.  Navigate to the project directory in your terminal.
3.  Run the following command to install the required dependencies:
    ```bash
    npm install
    ```
4.  Create a file named `.env` in the root directory.
5.  Copy the contents of `.env.example` into `.env` and update the values with your actual database credentials.

### Running the Application
1.  Start the server by running:
    ```bash
    node index.js
    ```
2.  Open your web browser and navigate to `http://localhost:3000`.

## Usage
-   **Select User**: Click on a family member's name tab to view their map.
-   **Add User**: Click "Add Family Member" to create a new profile.
-   **Add Country**: Type the name of a country in the input box and click "Add" to mark it as visited.
