const express = require("express");
const userCtrl = require("./home/homectrl");
const carCtrl = require("./home/carctrl");

const router = express.Router();

router.post("/login", userCtrl.process.login);
router.post("/register", userCtrl.process.register);

router.post("/cars", carCtrl.process.register);

//router.get("/cars/batteryTemp", carCtrl.process.saveTemp);
router.post("/cars/batteryTemp", carCtrl.process.saveTemp);

module.exports = router; // 이 코드는 나중에 use에 들어간다
