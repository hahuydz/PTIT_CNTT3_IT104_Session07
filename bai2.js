"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`${this.name} đã giảm tốc xuống ${this.speed} km/h`);
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`${this.name} đã tăng tốc lên ${this.speed} km/h`);
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
    }
}
const bike = new Bicycle("Xe đạp thể thao", 10, "B001", 21);
//# sourceMappingURL=bai2.js.map