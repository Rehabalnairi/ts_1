(function () {
    var counter = 0;
    var Student = /** @class */ (function () {
        function Student() {
            this.name = "Rehab";
            this.id = 12345;
            this.grade = 95;
            this.age = 20;
            this.university = true;
            this.login();
            this.sayHi();
            counter++;
        }
        Student.prototype.login = function () {
            console.log(this.name + " logged in");
        };
        Student.prototype.sayHi = function () {
            console.log("Hi, my name is " + this.name);
        };
        return Student;
    }());
    var user1 = new Student();
    var user2 = new Student();
    var user3 = new Student();
    var user4 = new Student();
    var user5 = new Student();
    var user6 = new Student();
    console.log("Number of Student: " + counter);
})();
