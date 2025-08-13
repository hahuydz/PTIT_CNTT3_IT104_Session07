"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Lớp trừu tượng Animal
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    // Phương thức in tên
    printName() {
        console.log(`Tên: ${this.name}`);
    }
}
// Lớp Cat kế thừa từ Animal
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
// Lớp Dog kế thừa từ Animal
class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}
// --- Test ---
const cat = new Cat("Mèo Mun");
cat.printName(); // In tên
cat.makeNoise(); // In tiếng kêu
console.log("-----");
const dog = new Dog("Chó Vàng");
dog.printName(); // In tên
dog.makeNoise(); // In tiếng kêu
//# sourceMappingURL=bai3.js.map