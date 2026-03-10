// SECTION 1: Personal Information Variables
const firstName = "Vahe";
const lastName = "Sargsyan";
const birthYear = 2002;
let currentYear = 2025;
let isStudent = true;
const hobbies = ["reading", "coding", "football"];
const contact = {
  email: "vahesargsyan387@mail.ru",
  phone: "+37477031276",
  city: "Yerevan"
};
// SECTION 2: Display Personal Information
console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${contact.city}.`);
console.log(
  `I am ${currentYear - birthYear} years old and currently ${
    isStudent ? "a student" : "not a student"
  }.`
);

// SECTION 3: Type Coercion and Comparison
const ageString = "25";
const ageNumber = 25;

console.log(ageString == ageNumber); // loose comparison
console.log(ageString === ageNumber); // strict comparison
console.log(typeof ageString);
console.log(typeof ageNumber);

// SECTION 4: Grade Calculation using if else..
const score = 95;
let grade;

if (score >= 90 && score <= 100) {
  grade = "A";
} else if (score >= 80 && score <= 89) {
  grade = "B";
} else if (score >= 70 && score <= 79) {
  grade = "C";
} else if (score >= 60 && score <= 69) {
  grade = "D";
} else {
  grade = "F";
}

console.log(`Grade: ${grade}`);

// SECTION 5: Grade Message (switch)
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Good job!");
    break;
  case "C":
    console.log("Keep improving.");
    break;
  case "D":
    console.log("Try harder.");
    break;
  case "F":
    console.log("Needs serious effort.");
    break;
  default:
    console.log("Invalid grade.");
}

// SECTION 6: Ternary Operators
console.log(
  grade === "A" || grade === "B" || grade === "C"
    ? "You passed."
    : "You failed."
);