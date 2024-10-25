import { app, PORT } from "../app.js";

app.listen(PORT, (err) => {
  console.log("확인");
  if (err) {
    console.error("서버 실행 중 오류 발생:", err);
  } else {
    console.log(`${PORT}번 포트 서버가 열렸습니다`);
  }
});
