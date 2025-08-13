"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    constructor(id, userName, password) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
    }
    login(inputPassword) {
        if (inputPassword === this.password) {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else {
            console.log("Sai mật khẩu");
        }
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}
class Manager extends Account {
    status;
    constructor(id, userName, password, status) {
        super(id, userName, password);
        this.status = status;
    }
    login(inputPassword) {
        if (this.status === "active") {
            super.login(inputPassword);
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}
// test
const acc1 = new Manager("M001", "admin", "admin123", "active");
const acc2 = new Manager("M002", "user", "user123", "banned");
acc1.login("admin123"); // Thành công
acc1.logout(); // Đăng xuất thành công           
console.log("-----");
acc2.login("user123"); // Tài khoản đã bị khóa
acc2.logout(); // Không thực hiện được vì tài khoản đã bị khóa                           
console.log("-----");
const emp = new Account("Hahuyy", "InHG", "0913005091");
emp.login("0913005091"); // Đăng nhập thành công            
emp.logout(); // Đăng xuất thành công
console.log("-----");
const user = new Manager("HaTrang", "InHG", "0916705675", "active");
user.login("0916705675"); // Đăng nhập thành công   
user.logout(); // Đăng xuất thành công
console.log("-----");
user.login("0916705675"); // Đăng nhập thành công
user.logout(); // Đăng xuất thành công                  
console.log("-----");
const manager = new Manager("Huy", "InHG", "0913005091", "active");
//# sourceMappingURL=bai5&6.js.map