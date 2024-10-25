import mysql from "mysql";

const db = mysql.createConnection({
  host: "127.0.0.1", // 호스트 주소
  user: "root", // 사용자 이름
  password: "1234", // MySQL 사용자 비밀번호
  database: "localtest", // 데이터베이스 이름
});

db.connect((err) => {
  if (err) {
    console.error("연결 실패:", err);
    return;
  }
  console.log("연결 성공");
});

export default db;

// import mysql from "mysql";

// const db = mysql.createConnection({
//   host: "127.0.0.1", // 호스트 주소
//   user: "root", // 사용자 이름
//   password: "1234", // MySQL 사용자 비밀번호
//   database: "localtest", // 데이터베이스 이름
// });

// db.connect();

// export default db;
