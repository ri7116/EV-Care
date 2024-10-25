const db = require("../config/db");

class CarStorage {
  // 차량 정보를 저장하는 함수
  static async save(carInfo) {
    return new Promise((resolve, reject) => {
      const query =
        "INSERT INTO cars(user_id, device_number, car_type) VALUES(?,?,?);";
      db.query(
        query,
        [carInfo.user_id, carInfo.device_number, carInfo.car_type],
        (err) => {
          if (err) reject(err);
          resolve({ success: true });
        }
      );
    });
  }
}

module.exports = CarStorage;
