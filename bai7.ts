class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: "active" | "closed";

    constructor(accountNumber: string, balance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = "active";
    }

    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
            console.log(`Đã nạp ${amount}. Số dư hiện tại: ${this.balance}`);
        } else {
            console.log("Số tiền nạp phải lớn hơn 0");
        }
    }

    public withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
            console.log(`Đã rút ${amount}. Số dư hiện tại: ${this.balance}`);
        } else {
            console.log("Số tiền rút không hợp lệ");
        }
    }

    public showHistory(): void {
        console.log(`--- Lịch sử giao dịch của tài khoản ${this.accountNumber} ---`);
        this.history.forEach(h => console.log(h));
    }
}

class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: string, balance: number = 0, interestRate: number = 0.05) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    public override withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            if (this.balance < 0) {
                this.balance = 0; // Đảm bảo không âm
            }
            this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
            console.log(`Đã rút ${amount}. Số dư hiện tại: ${this.balance}`);
        } else {
            console.log("Số tiền rút không hợp lệ hoặc vượt quá số dư");
        }
    }
}

// --- Test ---
const mySaving = new SavingAccount("AC001", 5000, 0.03);
mySaving.deposit(2000); // Nạp tiền
mySaving.withdraw(1000); // Rút tiền
mySaving.withdraw(7000); // Vượt quá số dư
mySaving.withdraw(6000); // Rút hết về 0
mySaving.showHistory();
