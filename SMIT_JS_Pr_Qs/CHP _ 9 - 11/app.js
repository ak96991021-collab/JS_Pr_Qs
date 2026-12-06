//Q no 1
// let city = prompt("Enter your city :");
// console.log(`Welcome to ${city} of lights`);

//Q no 2
// let gender = prompt("Enter your gender :").toLowerCase();
// if (gender == 'male') {
//     console.log('Good morning Sir');
// } else if (gender == 'female') {
//     console.log('Good morning maam');
// }else{
//     console.log('Invalid Keyword');
// }

//Q no 3
// let trafficLight = prompt("Enter a Traffic light");
// if (trafficLight == "red") {
//   console.log("Must Stop");
// } else if (trafficLight == "yellow") {
//   console.log("Ready to move");
// } else if (trafficLight == "green") {
//   console.log("move now");
// } else {
//   console.log("Invalid Keyword :");
// }

//Q no 4
// let fuelCar = +prompt("This time remaining Car fuel :");

// if (fuelCar <= 0.25) {
//     alert('Please refill the fuel in your car');
// } else {
//     alert('Thanks');
// }

//Q no 5

// Part (a)
// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }
//ans => True

//Part (b)
// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }

//ans => False

//Part (c)
// var c = 12;
// if (c++ === 13) {
//   alert("condition 1 is true");
// }
// //ans => False
// if (c++ === 13) {
//   alert("condition 1 is true");
// }
// //ans => True
// if (c === 13) {
//   alert("condition 2 is true");
// }
// //ans => False
// if (++c < 14) {
//   alert("condition 3 is true");
// }
// //ans => False
// if (c === 14) {
//   alert("condition 4 is true");
// }
//ans => False

//Record the outputs
// 1 == True

//Part (d)
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// //ans => True

//Part (e)
// if (true){
// alert("True");
// }
// //ans => True
// if (false){
// alert("False");
// }
// //ans => False

// Part (f)
// if("car" < "cat"){
// alert("car is smaller than cat");
// }
//ans = True

//Q no 6
// let eng = +prompt("Enter your english marks :");
// let phy = +prompt("Enter your Physics marks :");
// let math = +prompt("Enter your Math marks :");

// let totalMarks = 300;
// let obtainedMarks = (eng + phy + math);
// let percentage = Math.round(obtainedMarks * 100 / totalMarks);

// document.write("<b>Student Status</b> <br>")
// if (percentage >= 80) {
//     document.write(`Total Marks : ${totalMarks} <br>`);
//     document.write(`Marks Obtained : ${obtainedMarks} <br>`);
//     document.write(`Percentage : ${percentage}% <br>`);
//     document.write(`Grade : A+ <br>`);
//     document.write(`Excellent <br>`);
// } else if (percentage >= 70 && percentage <= 79) {
//     document.write(`Total Marks : ${totalMarks} <br>`);
//     document.write(`Marks Obtained : ${obtainedMarks} <br>`);
//     document.write(`Percentage : ${percentage}% <br>`);
//     document.write(`Grade : A <br>`);
//     document.write(`Good <br>`);
// } else if (percentage >= 60 && percentage <= 69) {
//     document.write(`Total Marks : ${totalMarks} <br>`);
//     document.write(`Marks Obtained : ${obtainedMarks} <br>`);
//     document.write(`Percentage : ${percentage}% <br>`);
//     document.write(`Grade : B <br>`);
//     document.write(`You need to improve <br>`);
// } else if (percentage < 60) {
//     document.write(`Total Marks : ${totalMarks} <br>`);
//     document.write(`Marks Obtained : ${obtainedMarks} <br>`);
//     document.write(`Percentage : ${percentage}% <br>`);
//     document.write(`Grade : Fail <br>`);
//     document.write(`Sorry <br>`);
// } else{
//     console.log('Invalid Number');
// }

//Q no 7
// let guess = 6;
// let userChoice = +prompt("Enter your correct number 1 to 10");

// if (guess === userChoice) {
//     console.log('Bingo! Correct answer');
// } else if(userChoice === guess+1) {
//     console.log('Close enough to the correct answer');
// } else{
//     console.log('Close incorrect answer');
// }

//Q no 8
// let num = +prompt("Enter your number divisible by 3.");
// if (num%3 === 0) {
//     console.log(num, ' is Divisible by 3');
// } else {
//     console.log(num, ' is not Divisible by 3');
// }

//Q no 9
// let num = +prompt("Enter your number even or odd");
// if (num%2 === 0) {
//     console.log(num, ' is even');
// } else {
//     console.log(num, ' is odd');
// }

//Q no 10
// let num = +prompt("Enter your temperature");

// if (num >= 40) {
//   console.log("It is too hot outside.");
// } else if (num >= 30) {
//   console.log("The Weather today is Normal.");
// } else if (num >= 20) {
//   console.log("Today’s Weather is cool.");
// } else if (num >= 10) {
//   console.log("OMG! Today’s weather is so Cool.");
// } else {
//   console.log("Invalid Number");
// }

//Q no 11
// let num1 = +prompt("Enter your First number");
// let sign = prompt("Enter your sign  [+ , - , * , / , %]");
// let num2 = +prompt("Enter your Second number");

// if (sign === "*") {
//   alert(`Result : ${num1 * num2} `);
// } else if (sign === "/") {
//   alert(`Result : ${num1 / num2} `);
// } else if (sign === "-") {
//   alert(`Result : ${num1 - num2} `);
// } else if (sign === "+") {
//   alert(`Result : ${num1 + num2} `);
// } else if (sign === "%") {
//   alert(`Result : ${num1 % num2} `);
// } else {
//   console.log("Invalid Keyword");
// }
