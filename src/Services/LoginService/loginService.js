
import apiclient from "../apiclient";

class LoginService {
  constructor() {
    this.basePath = "/api/LoginController"; // full path including Login
  }

  static _instance = null;

  // Get the singleton instance
  static getInstance() {
    if (!LoginService._instance) {
      LoginService._instance = new LoginService();
    }
    return LoginService._instance;
  }

 async login(userName, password) {
  const entity = {
    userName: userName,
  password: password
  }
    return await apiclient.post(`${this.basePath}/Login`, entity);
  }

  async register(userName, password, email) {
    const entity = {
    userName: userName,
  password: password,
  email: email
  }
  console.log("Register payload:", entity);
    return await apiclient.post(`${this.basePath}/Register`, entity);
  }
}

export default LoginService;
