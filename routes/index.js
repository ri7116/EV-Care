import express from "express";
import userCtrl from "./homectrl.js";
import carCtrl from "./carctrl.js";

const router = express.Router();

router.post("/login", userCtrl.process.login);
router.post("/register", userCtrl.process.register);

router.post("/cars/register", carCtrl.process.register);

export default router; //이 코드가 나중에 use에 들어간다
