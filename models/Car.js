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
    CarStorage.saveBatterytemp(this.body);
    return { success: true };
  }
}

module.exports = Car;
