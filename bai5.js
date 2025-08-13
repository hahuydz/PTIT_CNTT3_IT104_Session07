"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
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
class userAcc extends Account {
    status;
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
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
// --- Test ---
const acc1 = new userAcc("U001", "huy123", "123456", "user", "active");
const acc2 = new userAcc("U002", "nam456", "654321", "user", "banned");
acc1.login("123456"); // Thành công
acc1.logout(); // Đăng xuất thành công
console.log("-----");
acc2.login("654321"); // Tài khoản đã bị khóa
acc2.logout(); // Không làm gì vì chưa đăng nhập
//# sourceMappingURL=bai5.js.map