import { app, PORT } from "../app.js";

app.listen(PORT, () => {
  console.log(`${PORT}번 포트 서버가 열렸습니다`);
});
