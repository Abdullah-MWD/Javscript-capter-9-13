// CHAPTER 9-11
// Question 1
//  Write a program to take “city” name as input from user. If user enters “Karachi”, welcome the user like this: 
// “Welcome to city of lights”

var cityName = prompt("Enter your city name");

if (cityName === "Karachi" || cityName === "karachi"){
    alert("Welcome to city of lights");
}

else{
    alert("Welcome! to the " + cityName );
}

// Question 2
// Write a program to take “gender” as input from user. If the user is male, give the message: Good Morning Sir. If the 
// user is female, give the message: Good Morning Ma’am.

var gender = prompt("Enter your Gender ( Male or Female).")

if (gender === "Male" || gender === "male" ){
    alert("Good Morning Sir.");
}

else if (gender === "Female" || gender === "female"){
    alert("Good Morning Ma’am.");
}
else{
    alert("Good Morning");
}


// // Question 3
// Write a program to take input color of road traffic signal 
// from the user & show the message according to this table: 

// Signal color               Message 
//  Red                       Must Stop 
//  Yellow                    Ready to move 
//  Green                     Move now 
 
 var trafficSignal = prompt("Enter a color of Your traffic signal");

 if (trafficSignal === "Red" || trafficSignal === "red"){
    alert("In Red\nMust Stop");
 }
 else if (trafficSignal === "Yellow" || trafficSignal === "yellow"){
    alert("In Yellow\nReady to move");}

 else if (trafficSignal === "Green" || trafficSignal === "green"){
    alert("In Green\nMove now");}
    
    else{
        alert("This traffic color is not exist!")
    }

// Question 4
//  Write a program to take input remaining fuel in car (in litres) from user. If the current fuel is less than 0.25litres, 
// show the message “Please refill the fuel in your car”

var fuleInLiter = +prompt("Enter remaining fuel in car (in liters)");

if (fuleInLiter < 0.25 ){
    alert("Please refill the fuel in your car")
}
else{
    alert("Fuel level is stable")
}


// Question 5
// Run this script, & check whether alert message would be 
// displayed or not. Record the outputs. 
//  var a = 4; 
// if (++a === 5){ 
// alert("given condition for variable a is true"); 
// } 

//  var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is true"); 
// } 
// var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 
// if (c === 13){ 
// alert("condition 2 is true"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 
// if(c === 14){ 
// alert("condition 4 is true"); 
// } 
// var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 
//  if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// } 

//  if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// }


// Answer
// Question 5

// a. Output:
// given condition for variable a is true

// b. Output:
// No output

// c. Output:
// condition 2 is true
// condition 4 is true

// d. Output:
// The cost equals

// e. Output:
// True

// f. Output:
// car is smaller than cat


// Question 7
// Write a program to take input the marks obtained in three subjects & total marks. Compute & show the resulting 
// percentage on your page. Take percentage & compute grade as per following table: 

var totalMarks2 = +prompt("Enter Your total marks of three subjects");
var obtainedMarks = +prompt("Enter Your obtained marks of three subjects");

var percentage = (obtainedMarks / totalMarks2) * 100;

var grade;
var remarks;

if (percentage >= 80) {

    grade = "A-one";
    remarks = "Excellent";

}

else if (percentage >= 70) {

    grade = "A";
    remarks = "Good";

}

else if (percentage >= 60) {

    grade = "B";
    remarks = "You need to improve";

}

else {

    grade = "Fail";
    remarks = "Sorry";

}

document.write("<h1>Marks Sheet</h1>");

document.write("Total marks : " + totalMarks2 + "<br><br>");

document.write("Marks obtained : " + obtainedMarks + "<br><br>");

document.write("Percentage : " + percentage + "%" + "<br><br>");

document.write("Grade : " + grade + "<br><br>");

document.write("Remarks : " + remarks);

// Question 7
//  Guess game: 
// Store a secret number (ranging from 1 to 10) in a variable. Prompt user to guess the secret number. 
// a. If user guesses the same number, show “Bingo! Correct answer”. 
// b. If the guessed number +1 is the secret number, show “Close enough to the correct answer”.

var guessNumber = +prompt("Guess th secret Number");

var secretNumber = 7;
if (guessNumber === secretNumber){
    alert("Bingo! Correct answer");
}
else if (secretNumber === guessNumber + 1){
    alert("Close enough to the correct answer")
}

else{
    alert("Wrong guess")
}

// Question 8
//  Write a program to check whether the given number is divisible by 3. Show the message to the user if the number 
// is divisible by 3.

var enterNum = prompt("Enter a number to check whether it is divisible by 3 or not:");

if (enterNum % 3 === 0){
    alert("Yes! " + enterNum + " is divisible by 3.")
}
else{
    alert("No! " + enterNum + " is not divisible by 3.")
}

// Question 9
// Write a program that checks whether the given input is an even number or an odd number.

var number = +prompt("Enter a number");

if (number % 2 === 0) {

    alert(number + " is an Even Number");

}

else {

    alert(number + " is an Odd Number");

}

// Question 10
// Write a program that takes temperature as input and shows a message based on following criteria 
// a. T > 40 then “It is too hot outside.” 
// b. T > 30 then “The Weather today is Normal.” 
// c. T > 20 then “Today’s Weather is cool.” 
// d. T > 10 then “OMG! Today’s weather is so Cool.”

var tempNum = +prompt("Enter today's temperature");

if (tempNum > 40){
    alert("It is too hot outside.")
}

else if (tempNum > 30){
    alert("The Weather today is Normal.");
}

else if (tempNum > 20){
    alert("Today’s Weather is cool.");
}

else if (tempNum > 10){
    alert("OMG! Today’s weather is so Cool.");
}

else{
    alert("It is very cold outside.")
}


// Question 11
// Write a program to create a calculator for +,-,*, / & % using if statements. Take the following input: 
// a. First number 
// b. Second number 
// c. Operation (+, -, *, /, %) 
// Compute & show the calculated result to user.


var firstNum = +prompt("Enter first number");

var secondNum = +prompt("Enter second number");

var operation = prompt("Enter operation (+, -, *, /, %)");

if (operation === "+") {

    alert(firstNum + secondNum);

}

else if (operation === "-") {

    alert(firstNum - secondNum);

}

else if (operation === "*") {

    alert(firstNum * secondNum);

}

else if (operation === "/") {

    alert(firstNum / secondNum);

}

else if (operation === "%") {

    alert(firstNum % secondNum);

}

else {

    alert("Invalid Operation");

}





// Chater 12- 13

// Question 1:

// Write a program that takes a character (number or string) in a variable & checks whether the given input is a number, uppercase letter or lower case letter. (Hint: ASCII codes:- A=65, Z=90, a=97, z=122).

var input = prompt("Enter a character:");
var ascii = input.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    alert("The input is a Number");
}
else if (ascii >= 65 && ascii <= 90) {
    alert("The input is an Uppercase Letter");
}
else if (ascii >= 97 && ascii <= 122) {
    alert("The input is a Lowercase Letter");
}
else {
    alert("Invalid Input");
}


// Question 2:

// Write a JavaScript program that accept two integers and display the larger. Also show if the two integers are equal.

var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");

if (num1 > num2) {
    alert("Larger number is: " + num1);
}
else if (num2 > num1) {
    alert("Larger number is: " + num2);
}
else {
    alert("Both integers are equal");
}

// Question 3:

// Write a program that takes input a number from user & state whether the number is positive, negative or zero.

var number = +prompt("Enter a number:");

if (number > 0) {
    alert("The number is Positive");
}
else if (number < 0) {
    alert("The number is Negative");
}
else {
    alert("The number is Zero");
}

// Question 4:

// Write a program that takes a character (i.e. string of length 1) and returns true if it is a vowel, false otherwise.

var ch = prompt("Enter a character:");

if (
    ch === "a" || ch === "e" || ch === "i" ||
    ch === "o" || ch === "u" ||
    ch === "A" || ch === "E" || ch === "I" ||
    ch === "O" || ch === "U"
) {
    alert("true");
}
else {
    alert("false");
}

// Question 5:

// Write a program that

// Store correct password in a JS variable.
// Asks user to enter his/her password.
// Validate the two passwords:
// Check if user has entered password. If not, show message "Please enter your password".
// Check if both passwords are same. If they are same, show message "Correct! The password you entered matches the original password".
// Show "Incorrect password" otherwise.

var correctPassword = "abc123";
var userPassword = prompt("Enter your password:");

if (userPassword === "" || userPassword === null) {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}

// Question 6:

// This if/else statement does not work. Try to fix it.

// Given Code:
// var greeting;
// var hour = 13;
 
// if (hour < 18) {
// greeting = "Good day";
// else
// greeting = "Good evening";
// }

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}

// Question 7:

// 7. Write a program that takes time as input from user in 24 
// hours clock format like: 1900 = 7pm. Implement the 
// following case using if, else & else if statements

var time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
    alert("Good Morning");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night");
}
else {
    alert("Invalid Time");
}