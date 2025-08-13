"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Lớp trừu tượng Person
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    // Phương thức có sẵn trong lớp Person
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
// Lớp Student kế thừa từ Person
class Student extends Person {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    // Ghi đè phương thức displayInfo
    displayInfo() {
        console.log(`Mã sinh viên: ${this.id}`);
        console.log(`Tên sinh viên: ${this.name}`);
    }
}
// Lớp Teacher kế thừa từ Person
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    // Ghi đè phương thức displayInfo
    displayInfo() {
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
//# sourceMappingURL=bai4.js.map