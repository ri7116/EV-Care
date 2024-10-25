const CarStorage = require("./CarStorage");

class Car {
  // 프로퍼티 생성자
  constructor(body) {
    this.body = body;
  }

  // 차량 등록 메서드
  async register() {
    CarStorage.save(this.body);
    return { success: true };
  }
}

module.exports = Car;
