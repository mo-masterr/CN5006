
function EmployeeInfo(name, Salary) {
    console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}

// Display current date and time
const currentDateTime = new Date();

console.log("This is my first program");
console.log("Program run on: " + currentDateTime.toLocaleString());

var EmpName = "Mohammed";
var EmpSalary = 50000;

// Calling the function
EmployeeInfo(EmpName, EmpSalary);


// Exercise 2 - Arrow Functions
const EmpSkills = (skills, Name, LabGrp) => {
    console.log("Student ID: " + Name + " Expert in " + skills);
    console.log("Lab Group Name: " + LabGrp);
};

EmpSkills("Java", "U2902437", "Group 5");


// Exercise 3 - Local Modules
const student = require('./StudentInfo');
const person = require('./Person');

console.log("Student Name: " + student.getName());
console.log(student.Location());
console.log(student.dob);

console.log(student.Studentgrade());
console.log("Grade is " + student.Studentgrade(55));

const person1 = new person("Jim", 25, "myemail@gmail.com");

console.log("Using Person Module", person1.getPersonInfo());
console.log("Program ended");
