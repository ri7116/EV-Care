import mysql from "mysql2";

const db = mysql.createConnection({
  host: "cooperation6team.c3uk8eymwvsn.ap-northeast-2.rds.amazonaws.com",
  user: "yoo",
  password: "kdkd8743",
  database: "cooperation6team",
});

db.connect();

export default db;
