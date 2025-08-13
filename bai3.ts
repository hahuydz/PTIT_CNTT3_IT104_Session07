// Lớp trừu tượng Animal
abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Phương thức abstract (bắt buộc lớp con cài đặt)
    abstract makeNoise(): void;

    // Phương thức in tên
    public printName(): void {
        console.log(`Tên: ${this.name}`);
    }
}

// Lớp Cat kế thừa từ Animal
class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

// Lớp Dog kế thừa từ Animal
class Dog extends Animal {
    public makeNoise(): void {
        console.log("gâu gâu");
    }
}

// --- Test ---
const cat = new Cat("Mèo Mun");
cat.printName();  // In tên
cat.makeNoise();  // In tiếng kêu

console.log("-----");

const dog = new Dog("Chó Vàng");
dog.printName();  // In tên
dog.makeNoise();  // In tiếng kêu
