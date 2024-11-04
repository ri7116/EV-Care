const CarStorage = require("./CarStorage");

class Car {
  // 프로퍼티 생성자
  constructor(body) {
    this.body = body;
  }

  // 차량 등록 메서드
  async register() {
    CarStorage.register(this.body);
    return { success: true };
  }

  // battery temp 저장 메서드
  async saveBatteryTemp() {
    CarStorage.saveBatteryTemp(this.body);
    return { success: true };
  }

  // battery temp 전송 메서드
  async sendBatteryTemp() {
    const data = await CarStorage.sendBatteryTemp(this.body);
    return data;
  }

  // battery temp page send
  async sendBatteryTempPage() {
    const data = await CarStorage.sendBatteryTempPage(this.body);
    return data;
  }
  // cell voltage 저장 메서드
  async saveCellVoltage() {
    CarStorage.saveCellvoltage(this.body);
    return { success: true };
  }

  async saveBatteryStatus() {
    CarStorage.saveBatteryStatus(this.body);
    return { success: true };
  }
}

module.exports = Car;
