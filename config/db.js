const mysql = require("mysql");

const db = mysql.createConnection({
  host: "cooperation6team.c3uk8eymwvsn.ap-northeast-2.rds.amazonaws.com",
  user: "yoo",
  password: "kdkd8743",
  database: "cooperation6team",
});

// const db = mysql.createConnection({
//   host: "127.0.0.1", // 호스트 주소
//   user: "root", // 사용자 이름
//   password: "1234", // MySQL 사용자 비밀번호
//   database: "localtest", // 데이터베이스 이름
// });

db.connect((err) => {
  if (err) {
    console.error("DB 연결 실패:", err);
    return;
  }
  console.log("DB 연결 성공");
});

module.exports = db;
