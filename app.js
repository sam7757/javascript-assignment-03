//  QUESTION 01

let city = prompt("Enter your city name:");


if (city && city.toLowerCase() === "karachi") {
    console.log("Welcome to city of lights");
}


//  QUESTION 02


let gender = prompt("Enter your gender (male/female):");

if (gender) {
    gender = gender.toLowerCase();
    
    if (gender === "male") {
        console.log("Good Morning Sir.");
    } else if (gender === "female") {
        console.log("Good Morning Ma'am.");
    } else {
        console.log("Good Morning.");
    }
}


//  QUESTION 03


let signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");

if (signalColor) {
    signalColor = signalColor.toLowerCase();

    
    switch (signalColor) {
        case "red":
            console.log("Must Stop");
            break;
        case "yellow":
            console.log("Ready to move");
            break;
        case "green":
            console.log("Move now");
            break;
        default:
            console.log("Invalid traffic signal color");
    }
}


//  QUESTION 04


let remainingFuel = parseFloat(prompt("Enter remaining fuel in your car (in litres):"));


if (!isNaN(remainingFuel) && remainingFuel < 0.25) {
    console.log("Please refill the fuel in your car");
}


//  QUESTION 05

// === Part A ===
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// === Part B ===
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// === Part C ===
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}
// === Part D ===
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// === Part E ===
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// === Part F ===
if ("car" < "cat") {
    alert("car is smaller than cat");
}


//  QUESTION 06


let subject1 = parseFloat(prompt("Enter marks obtained in Subject 1:"));
let subject2 = parseFloat(prompt("Enter marks obtained in Subject 2:"));
let subject3 = parseFloat(prompt("Enter marks obtained in Subject 3:"));
let totalMarks = parseFloat(prompt("Enter total marks (e.g., 300):"));


let totalObtained = subject1 + subject2 + subject3;
let percentage = (totalObtained / totalMarks) * 100;


let grade = "";
let remarks = "";


if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}


console.log("<h1>Marks Sheet</h1>");
console.log("Total marks : " + totalMarks);
console.log("Marks obtained : " + totalObtained);
console.log("Percentage : " + percentage.toFixed(0) + "%");
console.log("Grade : " + grade);
console.log("Remarks : " + remarks);


//  QUESTION 07


const secretNumber = 7; 


let userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));


if (userGuess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
} else {
    alert("Try again!");
}


//  QUESTION 08


let number = parseInt(prompt("Enter a number to check if it's divisible by 3:"));


if (number % 3 === 0) {
    alert("The number is divisible by 3");
} else {
    alert("The number is not divisible by 3");
}


//  QUESTION 09


let checkNum = parseInt(prompt("Enter a number to check if it is Even or Odd:"));


if (checkNum % 2 === 0) {
    alert("It is an even number");
} else {
    alert("It is an odd number");
}


//  QUESTION 10


let T = parseFloat(prompt("Enter current temperature:"));


if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today’s Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("It's freezing outside!");
}


//  QUESTION 11


let firstNum = parseFloat(prompt("Enter first number:"));
let secondNum = parseFloat(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /, %):");

let result;


if (operation === "+") {
    result = firstNum + secondNum;
} else if (operation === "-") {
    result = firstNum - secondNum;
} else if (operation === "*") {
    result = firstNum * secondNum;
} else if (operation === "/") {
    if (secondNum !== 0) {
        result = firstNum / secondNum;
    } else {
        result = "Error (Cannot divide by zero)";
    }
} else if (operation === "%") {
    result = firstNum % secondNum;
} else {
    result = "Invalid operation";
}


alert("Result: " + result);


