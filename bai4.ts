// Lớp trừu tượng Person
abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Phương thức có sẵn trong lớp Person
    public displayInfo(): void {
        console.log(`Tên: ${this.name}`);
    }
}

// Lớp Student kế thừa từ Person
class Student extends Person {
    public id: string;

    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }

    // Ghi đè phương thức displayInfo
    public override displayInfo(): void {
        console.log(`Mã sinh viên: ${this.id}`);
        console.log(`Tên sinh viên: ${this.name}`);
    }
}

// Lớp Teacher kế thừa từ Person
class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    // Ghi đè phương thức displayInfo
    public override displayInfo(): void {
        console.log(`Tên giáo viên: ${this.name}`);
        console.log(`Môn giảng dạy: ${this.subject}`);
    }
}

// --- Test ---
const student = new Student("Nguyễn Văn A", "SV001");
student.displayInfo();

console.log("-----");

const teacher = new Teacher("Trần Thị B", "Toán");
teacher.displayInfo();
