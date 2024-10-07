import express from "express";
import ctrl from "./homectrl.js";

const app = express();
const router = express.Router();

router.post("/login", ctrl.process.login);

router.post("/register", ctrl.process.register);

router.get("/tmp", (req, res) => {
  res.json({ 연결: "성공" });
});

export default router; //이 코드가 나중에 use에 들어간다
