//Q no 1
// let userCharacter = prompt("Enter a one character [number, string]");

// if (userCharacter && userCharacter.length === 1) {
//     let asciiCode = userCharacter.charCodeAt(0);

//   if (asciiCode >= 48 && asciiCode <= 57) {
//     alert("Ye Number hai.");
//   } else if (asciiCode >= 65 && asciiCode <= 90) {
//     alert("Ye ek String hai. Lekin UpperCase");
//   } else if (asciiCode >= 97 && asciiCode <= 122) {
//     alert("Ye ek String hai. Lekin LowerCase");
//   }

// } else {
//   console.log("Invalid Keyword");
// }

//Q no 2
// let num1 = +prompt("Enter First Number :");
// let num2 = +prompt("Enter Second Number :");

// if (num1 > num2) {
//     console.log(`${num1} is Larger number`);
// } else if(num1 < num2){
//     console.log(`${num2} is Larger number`);
// } else if(num1 == num2){
//     console.log(`num1 ${num1} and num2 ${num2} is Equal`);
// } else{
//     console.log("Invalid Keyword");
// }

//Q no 3
// let num = +prompt("Enter Positive : Negative Number Check:");
// if (num >= 0) {
//     console.log(num, ' is Positive');
// } else {
//     console.log(num, ' is Negative');
// }

//Q no 4
// let strVowels = prompt("Enter one Character").toLowerCase();
// if (strVowels.length == 1) {
//   if (
//     strVowels == "a" ||
//     strVowels == "e" ||
//     strVowels == "i" ||
//     strVowels == "o" ||
//     strVowels == "u"
//   ) {
//     console.log(strVowels, " is Vowels");
//   } else {
//     console.log(strVowels, " is Consonants");
//   }
// } else {
//   console.log("Any one Character");
// }


//Q no 5
// let storePassword = 5445;
// let userPassword = +prompt('Enter Your Password :');

// if(storePassword == userPassword){
//     console.log('Correct! The password you entered matches the original password');
// } else{
//     console.log('Please enter your password');
// }

//Q no 6
// This if/else statement does not work. Try to fix it:
// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// }else{
// greeting = "Good evening";
// }
// console.log(greeting);


//Q no 7
let clock = +prompt('Enter 24-hour clock format');

if (clock >= 100 && clock <= 199) {
    console.log("1:am");   
} else if (clock >= 200 && clock <= 299) {
    console.log("2:am");   
} else if (clock >= 300 && clock <= 399) {
    console.log("2:am");   
} else if (clock >= 400 && clock <= 499) {
    console.log("4:am");   
} else if (clock >= 500 && clock <= 599) {
    console.log("5:am");   
} else if (clock >= 600 && clock <= 699) {
    console.log("6:am");   
} else if (clock >= 700 && clock <= 799) {
    console.log("7:am");   
} else if (clock >= 800 && clock <= 899) {
    console.log("8:am");   
} else if (clock >= 900 && clock <= 999) {
    console.log("9:am");   
} else if (clock >= 1000 && clock <= 1099) {
    console.log("10:am");   
} else if (clock >= 1100 && clock <= 1199) {
    console.log("11:am");   
} else if (clock >= 1200 && clock <= 1299) {
    console.log("12:am");   
} else if (clock >= 1300 && clock <= 1399) {
    console.log("1:Pm");   
} else if (clock >= 1400 && clock <= 1499) {
    console.log("2:Pm");   
} else if (clock >= 1500 && clock <= 1599) {
    console.log("3:Pm");   
} else if (clock >= 1600 && clock <= 1699) {
    console.log("4:Pm");   
} else if (clock >= 1700 && clock <= 1799) {
    console.log("5:Pm");   
} else if (clock >= 1800 && clock <= 1899) {
    console.log("6:Pm");   
} else if (clock >= 1900 && clock <= 1999) {
    console.log("7:Pm");   
} else if (clock >= 2000 && clock <= 2099) {
    console.log("8:Pm");   
} else if (clock >= 2100 && clock <= 2199) {
    console.log("9:Pm");   
} else if (clock >= 2200 && clock <= 2299) {
    console.log("10:Pm");   
} else if (clock >= 2300 && clock <= 2399) {
    console.log("11:Pm");   
} else if (clock >= 2400 && clock <= 2499) {
    console.log("12:Pm");   
}
else{
    console.log('Invalid Number');
}