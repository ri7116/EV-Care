const db = require("../config/db");

class UserStorage {
  // 유저의 모든 속성을 얻는 함수
  static async getUsersInfo(email) {
    try {
      const query = "SELECT * FROM user WHERE email=?";
      const [rows] = await db.query(query, [email]);
      return rows[0];
    } catch (err) {
      throw err;
    }
  }

  // 유저의 정보를 저장하는 함수
  static async save(userInfo) {
    try {
      const query =
        "INSERT INTO user(nickname, email, password) VALUES(?,?,?);";
      await db.query(query, [
        userInfo.nickname,
        userInfo.email,
        userInfo.password,
      ]);
      return { success: true };
    } catch (err) {
      throw err;
    }
  }
}

module.exports = UserStorage;
