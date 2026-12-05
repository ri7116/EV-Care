// .env 값을 먼저 읽어야 DB·Twilio 설정이 들어간다 (app보다 먼저 실행)
require("dotenv").config();

const { app, PORT } = require("../app");

app.listen(PORT, (err) => {
  if (err) {
    console.error("서버 실행 중 오류 발생:", err);
  } else {
    console.log(`${PORT}번 포트 서버가 열렸습니다`);
  }
});
