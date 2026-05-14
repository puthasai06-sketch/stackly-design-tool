const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "buguser",
  password: "password123",
  database: "bugtracker"
});

module.exports = db;
