// Student Information
const studentName = "Mohammed-Ali Master";
const studentID = "U2902437";
const labGroup = "Group 5";

console.log("Student Name: " + studentName);
console.log("Student ID: " + studentID);
console.log("Lab Group: " + labGroup);

// Display current date and time
const currentDateTime = new Date();

console.log("\nCurrent Date and Time:");
console.log(currentDateTime.toLocaleString("en-GB"));

// Arrow function
const favouriteLanguage = (language) => {
    console.log("\nFavourite Programming Language: " + language);
};

favouriteLanguage("JavaScript");

// Calculate verification number
const lastFourDigits = studentID.slice(-4);
let verificationNumber = 0;

for (let digit of lastFourDigits) {
    verificationNumber += Number(digit);
}

console.log("\nVerification Number: " + verificationNumber);
