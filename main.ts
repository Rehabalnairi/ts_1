(function () {
let counter = 0;

class Student {
  public name: string = "Rehab";
  private id: number = 12345;
  protected grade: number = 95;
  public age: number = 20;
  public university: boolean = true;

  constructor() {
    
    this.login();
    this.sayHi();
    counter++;
    
  }
  
  
  login() {
    console.log(this.name + " logged in");
  }

  sayHi() {
    console.log("Hi, my name is " + this.name);
  }

  }

let user1 = new Student();
let user2 = new Student();
let user3 = new Student();
let user4 = new Student();
let user5 = new Student();
let user6 = new Student();

console.log("Number of Student: " + counter); 
})();   