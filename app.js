const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const router = require("./routes/index"); // routes 폴더에서 router

const app = express();
const PORT = 4000;

app.use(morgan("dev")); //배포환경이면 combined 개발환경이면 dev
app.use(cors());
app.use(express.json()); // POST에서 body를 JSON 형식으로 사용할 수 있게 도와주는 코드
app.use(express.urlencoded({ extended: true }));
app.use("/", router); // 라우터와 연동

// 라우터에서 넘어온 에러를 한곳에서 처리한다. 요청 하나가 실패해도 서버는 계속 돈다.
app.use((err, req, res, next) => {
  console.error(`[${req.method} ${req.originalUrl}]`, err);
  if (res.headersSent) return next(err);
  res.status(500).json({ success: false, message: "서버 오류가 발생했습니다." });
});

module.exports = { app, PORT };
