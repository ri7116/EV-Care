const twilio = require("twilio");
const db = require("../config/db");

// Twilio 화재 경보 설정은 .env에서 읽는다 (.env.example 참고)
const {
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_FROM_NUMBER,
  ALERT_PHONE_NUMBER,
} = process.env;
const twilioClient =
  TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN
    ? twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    : null;

class CarStorage {
  // 차량 정보를 저장하는 함수
  static async register(carInfo) {
    try {
      const query =
        "INSERT INTO car(email, device_number, car_type) VALUES(?,?,?);";
      await db.query(query, [
        carInfo.email,
        carInfo.device_number,
        carInfo.car_type,
      ]);
      return { success: true };
    } catch (err) {
      throw err;
    }
  }

  // battery temp를 저장하는 함수
  static async saveBatteryTemp(data) {
    try {
      const tableName = `battery_temp_0${data.module_number}`;
      const query = `INSERT INTO ${tableName}(device_number, module_number, module_temp) VALUES(?,?,?);`;

      //문자보내기
      if (data.module_temp >= 50) {
        if (twilioClient && TWILIO_FROM_NUMBER && ALERT_PHONE_NUMBER) {
          // 문자 발송 실패가 온도 저장이나 서버를 멈추지 않도록 응답을 기다리지 않고 에러만 기록
          twilioClient.messages
            .create({
              to: ALERT_PHONE_NUMBER,
              from: TWILIO_FROM_NUMBER,
              body: "차량 화재 발생! 출동 부탁드립니다.",
            })
            .catch((err) => console.error("화재 경보 문자 발송 실패:", err.message));
        } else {
          console.warn("Twilio 설정이 없어 화재 경보 문자를 보내지 않았습니다.");
        }
      }

      await db.query(query, [
        data.device_number,
        data.module_number,
        data.module_temp,
      ]);
      return { success: true };
    } catch (err) {
      throw err;
    }
  }

  // battery temp를 전송하는 함수
  static async sendBatteryTemp(data) {
    try {
      const tableName = `battery_temp_0${data.module_number}`;
      const query = `
        SELECT 
          device_number, 
          module_number, 
          module_temp, 
          created_at
        FROM ${tableName}
        WHERE device_number = ?
        ORDER BY created_at DESC
        LIMIT 1;
      `;
      const [rows] = await db.query(query, [data.device_number]);
      return rows[0];
    } catch (err) {
      throw err;
    }
  }

  // battery temp를 페이지 단위로 전송하는 함수
  static async sendBatteryTempPage(data) {
    try {
      const tableName = `battery_temp_0${data.module_number}`;
      const limit = 10;
      const offset = (data.page - 1) * limit;
      const query = `
        SELECT 
          device_number, 
          module_number, 
          module_temp, 
          created_at
        FROM ${tableName}
        WHERE device_number = ?
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?;
      `;
      const [rows] = await db.query(query, [data.device_number, limit, offset]);
      return rows;
    } catch (err) {
      throw err;
    }
  }

  // cell voltage를 저장하는 함수
  static async saveCellVoltage(data) {
    try {
      const tableIndex = data.ten_num;
      const tableName = `cell_voltage_${tableIndex}`;
      const columns = {
        0: [
          "cell_00",
          "cell_01",
          "cell_02",
          "cell_03",
          "cell_04",
          "cell_05",
          "cell_06",
          "cell_07",
          "cell_08",
          "cell_09",
        ],
        1: [
          "cell_10",
          "cell_11",
          "cell_12",
          "cell_13",
          "cell_14",
          "cell_15",
          "cell_16",
          "cell_17",
          "cell_18",
          "cell_19",
        ],
        2: [
          "cell_20",
          "cell_21",
          "cell_22",
          "cell_23",
          "cell_24",
          "cell_25",
          "cell_26",
          "cell_27",
          "cell_28",
          "cell_29",
        ],
        3: [
          "cell_30",
          "cell_31",
          "cell_32",
          "cell_33",
          "cell_34",
          "cell_35",
          "cell_36",
          "cell_37",
          "cell_38",
          "cell_39",
        ],
        4: [
          "cell_40",
          "cell_41",
          "cell_42",
          "cell_43",
          "cell_44",
          "cell_45",
          "cell_46",
          "cell_47",
          "cell_48",
          "cell_49",
        ],
        5: [
          "cell_50",
          "cell_51",
          "cell_52",
          "cell_53",
          "cell_54",
          "cell_55",
          "cell_56",
          "cell_57",
          "cell_58",
          "cell_59",
        ],
        6: [
          "cell_60",
          "cell_61",
          "cell_62",
          "cell_63",
          "cell_64",
          "cell_65",
          "cell_66",
          "cell_67",
          "cell_68",
          "cell_69",
        ],
        7: [
          "cell_70",
          "cell_71",
          "cell_72",
          "cell_73",
          "cell_74",
          "cell_75",
          "cell_76",
          "cell_77",
          "cell_78",
          "cell_79",
        ],
        8: [
          "cell_80",
          "cell_81",
          "cell_82",
          "cell_83",
          "cell_84",
          "cell_85",
          "cell_86",
          "cell_87",
          "cell_88",
          "cell_89",
        ],
        9: [
          "cell_90",
          "cell_91",
          "cell_92",
          "cell_93",
          "cell_94",
          "cell_95",
          "cell_96",
          "cell_97",
        ],
      };

      const selectedColumns = columns[tableIndex];
      const placeholders = selectedColumns.map(() => "?").join(", ");
      const query = `
            INSERT INTO ${tableName} (
                device_number, ${selectedColumns.join(", ")}
            ) VALUES (?, ${placeholders});
        `;
      const values = [
        data.device_number,
        ...selectedColumns.map((col) => data[col]),
      ];

      await db.query(query, values);
      return { success: true };
    } catch (err) {
      console.error("Query Error:", err);
      throw err;
    }
  }

  //전압을 보내는 함수
  static async sendCellVoltage(data) {
    try {
      const tableNumber = data.ten_num;
      const tableName = `cell_voltage_${tableNumber}`;
      const startCell = tableNumber * 10;
      const endCell = tableNumber === 9 ? 97 : startCell + 9;
      let cellColumns = Array.from(
        { length: endCell - startCell + 1 },
        (_, i) => `cell_${String(startCell + i).padStart(2, "0")}`
      ).join(", ");

      if (data.ten_num == 9) cellColumns = cellColumns.substring(0, 70);

      const query = `
        SELECT 
            device_number, ${cellColumns}, created_at
        FROM ${tableName}
        WHERE device_number = ?
        ORDER BY created_at DESC
        LIMIT 1;
      `;

      const [rows] = await db.query(query, [data.device_number]);
      if (rows.length === 0) return { message: "No data found" };
      return rows[0];
    } catch (err) {
      throw err;
    }
  }

  //cell 전압 page
  static async sendCellVoltagePage(data) {
    try {
      const tableIndex = Math.floor(data.cell_number / 10);
      const tableName = `cell_voltage_${tableIndex}`;
      const cellColumn = `cell_${String(data.cell_number).padStart(2, "0")}`;
      const limit = 10;
      const offset = (data.page - 1) * limit;

      const query = `
        SELECT  
          ${cellColumn} AS cell_value, 
          created_at
        FROM ${tableName}
        WHERE device_number = ?
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?;
      `;

      const [rows] = await db.query(query, [data.device_number, limit, offset]);
      if (rows.length === 0) return { message: "No data found" };
      return rows;
    } catch (err) {
      throw err;
    }
  }

  // battery status를 저장하는 함수 위도 경도 추가
  static async saveBatteryStatus(data) {
    try {
      const query =
        "INSERT INTO battery_status(device_number, charging_percent, battery_power,charging,latitude,longitude) VALUES(?,?,?,?,?,?);";
      await db.query(query, [
        data.device_number,
        data.charging_percent,
        data.battery_power,
        data.charging,
        data.latitude,
        data.longitude,
      ]);
      return { success: true };
    } catch (err) {
      throw err;
    }
  }

  static async sendBatteryStatus(data) {
    const BATTERY_CAPACITY = 64;
    try {
      const query =
        "SELECT charging_percent, battery_power FROM battery_status WHERE device_number = ? ORDER BY created_at DESC LIMIT 1;";
      const [results] = await db.query(query, [data.device_number]);

      if (results.length > 0) {
        const charging_percent = results[0].charging_percent;
        const battery_power = results[0].battery_power;
        const soc = charging_percent / 100;
        const remaining_capacity = BATTERY_CAPACITY * (1 - soc);
        const charging_speed = Math.abs(battery_power);
        const remaining_time =
          charging_speed > 0 ? remaining_capacity / charging_speed : Infinity;
        const totalMinutes = Math.floor(remaining_time * 60);
        const Hour = Math.floor(totalMinutes / 60);
        const Minit = totalMinutes % 60;

        return { Hour, Minit };
      } else {
        return { message: "No battery status found for this device." };
      }
    } catch (err) {
      throw err;
    }
  }
}

module.exports = CarStorage;
