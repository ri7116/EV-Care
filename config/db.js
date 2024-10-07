import mysql from "mysql2";

const db = mysql.createConnection({
  host: "***REMOVED***",
  user: "yoo",
  password: "***REMOVED***",
  database: "cooperation6team",
});

db.connect();

export default db;
