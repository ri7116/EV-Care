import express from "express";

const app = express();

app.use(express.json()); // post에서 body를 json 형식으로 사용할 수 있게 도와주는 코드

app.listen(4000, () => {
  console.log("4000번 포트 서버가 열렸습니다");
});

// 온도 조회
app.get("/temperature", (req, res) => {
  res.json({ temp: 99 });
});

//리소스를 대체 해당 리소스가 없으면 생성
app.put("/temperature", (req, res) => {
  console.log(req.temp);
  const temp = req.body.temp;
  console.log(`temp : ${temp}`);
});
