class Vehicle {
    protected name : string;
    protected speed : number;
    protected id : string;

    constructor (name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public slowDown (amount: number): void {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`${this.name} đã giảm tốc xuống ${this.speed} km/h`);
    }
    public speedUp (amount: number) : void {
        this.speed += amount;
        console.log(`${this.name} đã tăng tốc lên ${this.speed} km/h`);
    }
    public showSpeed (): void {
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
    }       


}
class Bicycle extends Vehicle {
    private gear: number;

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    public showInfo(): void{

    }
}  
const bike =new Bicycle("Xe đạp thể thao", 10, "B001", 21);

