const express = require("express");
const userCtrl = require("./home/homectrl");
const carCtrl = require("./home/carctrl");

const router = express.Router();

router.post("/login", userCtrl.process.login);
router.post("/register", userCtrl.process.register);

router.post("/cars", carCtrl.process.register);

router.post("/cars/batteryTemp", carCtrl.process.saveTemp);
router.post("/cars/batteryTemp/app", carCtrl.process.sendTemp);
router.post("/cars/batteryTemp/list/app", carCtrl.process.sendTempPage);

router.post("/cars/cellVoltage", carCtrl.process.saveVoltage);
router.post("/cars/cellVoltage/app", carCtrl.process.sendVoltage);
router.post("/cars/cellVoltage/list/app", carCtrl.process.sendVoltagePage); // 구현해야됨

router.post("/cars/batteryStatus", carCtrl.process.savebattery_status);
router.post("/cars/batteryStatus/app", carCtrl.process.sendbattery_status);

module.exports = router; // 이 코드는 나중에 use에 들어간다
