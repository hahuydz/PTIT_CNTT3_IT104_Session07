class Employee {
  public name: string;
  protected company: string;
  protected phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }




public printInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Company: ${this.company}`);
    console.log(`Phone: ${this.phone}`);
  }
}
class Manager extends Employee {
  public teamSize: number;
  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }
  public override printInfo(): void {
      
    super.printInfo();
    console.log(`Team Size: ${this.teamSize}`);
  }

}
const emp = new Employee ("Hahuyy","InHG","0913005091",);
emp.printInfo();

console.log("-----");


const manager = new Manager("HaTrang", "InHG", "0916705675", 5);
manager.printInfo();

console.log("-----");
