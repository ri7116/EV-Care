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
  static async saveCellVoltage(data) {
    return new Promise((resolve, reject) => {
      const query = `
            INSERT INTO cell_voltage (
                car_device_number, cell_01, cell_02, cell_03, cell_04, cell_05,
                cell_06, cell_07, cell_08, cell_09, cell_10, cell_11, cell_12,
                cell_13, cell_14, cell_15, cell_16, cell_17, cell_18, cell_19,
                cell_20, cell_21
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        `;

      db.query(
        query,
        [
          data.car_device_number,
          data.cell_01,
          data.cell_02,
          data.cell_03,
          data.cell_04,
          data.cell_05,
          data.cell_06,
          data.cell_07,
          data.cell_08,
          data.cell_09,
          data.cell_10,
          data.cell_11,
          data.cell_12,
          data.cell_13,
          data.cell_14,
          data.cell_15,
          data.cell_16,
          data.cell_17,
          data.cell_18,
          data.cell_19,
          data.cell_20,
          data.cell_21,
        ],
        (err) => {
          if (err) {
            return reject(err);
          }
          resolve({ success: true });
        }
      );
    });
  }

  // cell voltage를 보내는 함수
  static async sendCellVoltage(data) {
    return new Promise((resolve, reject) => {
      const query = `
            SELECT 
                car_device_number, cell_01, cell_02, cell_03, cell_04, cell_05,
                cell_06, cell_07, cell_08, cell_09, cell_10, cell_11, cell_12,
                cell_13, cell_14, cell_15, cell_16, cell_17, cell_18, cell_19,
                cell_20, cell_21, created_at
            FROM cell_voltage
            WHERE car_device_number = ?
            ORDER BY created_at DESC
            LIMIT 1;
        `;

      db.query(query, [data.car_device_number], (err, results) => {
        if (err) {
          return reject(err);
        }
        if (results.length === 0) {
          return resolve({ message: "No data found" });
        }
        resolve(results[0]); // 최신 데이터 1개 반환
      });
    });
  }

  static async sendCellVoltagePage(data) {
    return new Promise((resolve, reject) => {
      // cell_number에 따라 컬럼명 결정
      const cellColumn = `cell_${String(data.cell_number).padStart(2, "0")}`;

      const limit = 10;
      const offset = (data.page - 1) * limit;

      const query = `
            SELECT 
                car_device_number, 
                ${cellColumn} AS cell_value, 
                created_at
            FROM cell_voltage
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
          if (results.length === 0) {
            return resolve({ message: "No data found" });
          }
          resolve(results);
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
