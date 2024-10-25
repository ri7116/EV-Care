import express from "express";
import router from "./routes/index.js"; // routes 폴더에서 router

const app = express();
const PORT = 5000;

app.use(express.json()); // post에서 body를 json 형식으로 사용할 수 있게 도와주는 코드
app.use(express.urlencoded({ extended: true }));
app.use("/", router); // 라우터랑 연동

export { app, PORT };
