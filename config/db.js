const mysql = require("mysql2");

const db = mysql.createPool({
  host: "",
  port: 3307,
  user: "root",
  password: "",
  database: "cloud",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = db.promise();
