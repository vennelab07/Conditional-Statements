//question-1
let num = 29;
if (num > 0) {
    console.log("Number is positive");//Number is positive
}
else if (num < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is zero");
}
//question-2
let num1 = 10
if (num1 % 2 === 0) {
    console.log("Even Number");//Even Number
}
else {
    console.log("Odd Number");
}
//question-3
let age = 17;
if (age >= 18) {
    console.log("Eligible to Vote");
}
else {
    console.log("Not Eligible to vote");//Not Eligible to vote
}
//question-4
let a = 12, b = 45, c = 30;
if (a > b && a > c) {
    console.log("a is Largest");
}
else if (b > a && b > c) {
    console.log("b is Largest");
}
else {
    console.log("c is Largest");
}
//question-5
let Grade = 85;
if (Grade >= 90 && Grade >= 100) {
    console.log("A");
} else if (Grade >= 75 && Grade <= 89) {
    console.log("B");//B
} else if (Grade >= 50 && Grade <= 74) {
    console.log("c");
} else {
    console.log("Fail");
}
//question-6
let num2 = 30;
if (num2 % 3 === 0 && num2 % 5 === 0) {
    console.log("Divisible by both");//Divisible by both
} else {
    console.log("Not Divisible by both");
}
//question-7
let letter = "e";
if (letter === "e" || letter === "s") {
    console.log("Vowel");//vowel
} else {
    console.log("consonant");
}
//questuon-8
let year = 2024;
if (year % 400 === 0 || year % 4 === 0 && year % 100 !== 0) {
    console.log("2024 is leap year")
} else {
    console.log("2024 is not a leap year")//2024 is  a leap year
}
//question-9
let ch = "@";
if (ch >= "A" && ch <= "Z") {
    console.log("Alphabet");
} else if (ch > 0 && ch > 50) {
    console.log("Digit");
} else {
    console.log("special character");//special character
}
//question-10
let p = 60, q = 60, r = 60;
if (p >= 0, q >= 0, r >= 0 && p + q + r === 180) {
    console.log("Valid triangle");//Valid Triangle
} else {
    console.log("not a Valid triangle");
}
