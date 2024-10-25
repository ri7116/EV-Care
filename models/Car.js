import CarStorage from "./CarStorage.js";

class Car {
  //프로퍼티 생성자
  constructor(body) {
    this.body = body;
  }

  //차량등록 매서드
  async register() {
    CarStorage.save(this.body);
    return { sucess: true };
  }
}

export default Car;
