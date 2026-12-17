const prompt = require('prompt-sync')();

const num1 = parseFloat(prompt("Enter the first number: "));
const num2 = parseFloat(prompt("Enter the second number: "));

const addition = num1 + num2;
const subtraction = num1 - num2;
const multiplication = num1 * num2;

console.log("Addition: " + addition);
console.log("Subtraction: " + subtraction);
console.log("Multiplication: " + multiplication);

if (num2 == 0) {
    console.log("Cannot divide by zero");
} else {
    console.log("Division: " + num1 / num2);
}