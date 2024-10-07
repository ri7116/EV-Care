import UserStorage from "./UserStorage.js";

class User {
  //프로퍼티 생성자
  constructor(body) {
    this.body = body;
  }

  //로그인 매서드
  async login() {
    const { email, password } = await UserStorage.getUsersInfo(this.body.email);

    if (email) {
      if (email === this.body.email && password === this.body.password)
        return { sucess: true };
    }
    return { sucess: false };
  }

  //회원가입 매서드
  async register() {
    UserStorage.save(this.body);
    return { sucess: true };
  }
}

export default User;
