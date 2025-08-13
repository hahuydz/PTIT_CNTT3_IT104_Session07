"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status; // "active", "inactive"
    constructor(accountNumber, initialBalance = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Số tiền nạp phải > 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải > 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Không đủ số dư để rút.");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
    }
    showHistory() {
        console.log(`Lịch sử giao dịch của TK ${this.accountNumber}:`);
        this.history.forEach((h, i) => {
            console.log(`${i + 1}. ${h}`);
        });
    }
}
// Lớp CheckingAccount cho phép rút quá số dư trong giới hạn overdraftLimit
class CheckingAccount extends Account {
    overdraftLimit;
    constructor(accountNumber, initialBalance = 0, overdraftLimit = 0) {
        super(accountNumber, initialBalance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải > 0");
            return;
        }
        // Kiểm tra nếu vượt quá giới hạn overdraft
        if (amount > this.balance + this.overdraftLimit) {
            console.log("Vượt quá giới hạn thấu chi!");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance} (có thể âm)`);
    }
}
// ----------------- Test -----------------
const myChecking = new CheckingAccount("123-456", 1000, 500);
myChecking.deposit(500); // Nạp thêm 500
myChecking.withdraw(1200); // Rút 1200 (vượt số dư nhưng trong hạn mức)
myChecking.withdraw(400); // Rút tiếp 400 (có thể chạm giới hạn)
myChecking.withdraw(200); // Rút vượt hạn mức -> bị chặn
myChecking.showHistory();
//# sourceMappingURL=bai8.js.map