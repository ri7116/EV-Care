const db = require("../config/db");

class CarStorage {
  // 차량 정보를 저장하는 함수
  static async register(carInfo) {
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

  // battery temp를 저장하는 함수
  static async saveBatteryTemp(data) {
    return new Promise((resolve, reject) => {
      const tableName = `battery_temp_0${data.module_number}`;
      const query = `INSERT INTO ${tableName}(car_device_number, module_number, module_temp) VALUES(?,?,?);`;
      db.query(
        query,
        [data.car_device_number, data.module_number, data.module_temp],
        (err) => {
          if (err) reject(err);
          resolve({ success: true });
        }
      );
    });
  }

  // battery temp를 전송하는 함수
  static async sendBatteryTemp(data) {
    return new Promise((resolve, reject) => {
      // module_number에 따라 테이블 이름 결정
      const tableName = `battery_temp_0${data.module_number}`;

      const query = `
        SELECT 
          car_device_number, 
          module_number, 
          module_temp, 
          created_at
        FROM ${tableName}
        WHERE car_device_number = ?
        ORDER BY created_at DESC
        LIMIT 1;
      `;
      db.query(query, [data.car_device_number], (err, results) => {
        if (err) {
          return reject(err);
        }
        resolve(results[0]);
      });
    });
  }

  // battery temp를 페이지 단위로 전송하는 함수
  static async sendBatteryTempPage(data) {
    return new Promise((resolve, reject) => {
      // module_number에 따라 테이블 이름 결정
      const tableName = `battery_temp_0${data.module_number}`;

      // 페이지당 10개의 데이터를 가져오기 위한 쿼리
      const limit = 10;
      const offset = (data.page - 1) * limit;
      const query = `
        SELECT 
          car_device_number, 
          module_number, 
          module_temp, 
          created_at
        FROM ${tableName}
        WHERE car_device_number = ?
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?;
      `;
      db.query(
        query,
        [data.car_device_number, limit, offset],
        (err, results) => {
          if (err) {
            return reject(err);
          }
          resolve(results);
        }
      );
    });
  }

  // cell voltage를 저장하는 함수
  static async saveCellvoltage(data) {
    return new Promise((resolve, reject) => {
      const query =
        "INSERT INTO cell_voltage(car_device_number, cell_number, voltage_value) VALUES(?,?,?);";
      db.query(
        query,
        [data.car_device_number, data.cell_number, data.voltage_value],
        (err) => {
          if (err) reject(err);
          resolve({ success: true });
        }
      );
    });
  }

  // battery status를 저장하는 함수
  static async saveBatteryStatus(data) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO battery_status(
          car_device_number, 
          cell_number, 
          auxiliary_battery_voltage, 
          battery_power, 
          state_of_charge_display, 
          hv_charging_status, 
          battery_current, 
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?);
      `;
      db.query(
        query,
        [
          data.car_device_number,
          data.cell_number,
          data.auxiliary_battery_voltage,
          data.battery_power,
          data.state_of_charge_display,
          data.hv_charging_status,
          data.battery_current,
          data.created_at || new Date(), // created_at을 제공하지 않으면 현재 시간 사용
        ],
        (err) => {
          if (err) reject(err);
          resolve({ success: true });
        }
      );
    });
  }
}

module.exports = CarStorage;
