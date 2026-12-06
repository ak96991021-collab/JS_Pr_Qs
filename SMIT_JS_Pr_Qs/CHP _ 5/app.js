//Q no 1
// let a = 3;
// let b = 5;

// document.write(`Addition of ${a} and ${b} is ${a+b} <br>`)

//Q no 2
// let a = 3;
// let b = 5;

// document.write(`Subtraction of ${a} and ${b} is ${a-b} <br>`)
// document.write(`Multiplicaton of ${a} and ${b} is ${a*b} <br>`)
// document.write(`Division of ${a} and ${b} is ${a/b} <br>`)
// document.write(`Modulus of ${a} and ${b} is ${a%b}`)


//Q no 3

// let a;
// document.write("Value after variable declaration is: ", a ,"<br>");
// a = 5;
// document.write("Initial Value is : ", a);
// a++;
// document.write("<br>Value after increment is : ", a);
// a += 7;
// document.write("<br>Value after addition is : ", a);
// a--;
// document.write("<br>Value after Decrement is : ", a);
// a %= 3;
// document.write("<br>Value after Modulus is : ", a);

// document.write("<br>The Remainder is : ", a);

//Q no 4

// let movieTicket = 600;
// let buy = 5;
// document.write(`Movie Ticket is ${movieTicket} PKR and Buying ${buy} Tickets : <br>`);
// document.write(`Total Bill of : ${movieTicket*buy}`);

//Q no 5

// let getTable = 4;

// document.write(`Table of ${getTable} <br>`);
// document.write(`${getTable} x 1 = ${getTable*1} <br>`);
// document.write(`${getTable} x 2 = ${getTable*2} <br>`);
// document.write(`${getTable} x 3 = ${getTable*3} <br>`);
// document.write(`${getTable} x 4 = ${getTable*4} <br>`);
// document.write(`${getTable} x 5 = ${getTable*5} <br>`);
// document.write(`${getTable} x 6 = ${getTable*6} <br>`);
// document.write(`${getTable} x 7 = ${getTable*7} <br>`);
// document.write(`${getTable} x 8 = ${getTable*8} <br>`);
// document.write(`${getTable} x 9 = ${getTable*9} <br>`);
// document.write(`${getTable} x 10 = ${getTable*10}`);

//Q no 6

// let celsius = 25;
// let celsiusToFahrenheit = (celsius * 9/5) + 32;
// document.write(`celsius convert to Fahrenheit : <b> ${celsius}*C is ${celsiusToFahrenheit}*F </b> <br>`);

// let fahrenheit = 70;
// let fahrenheitToCelsius = (fahrenheit - 32) * 5/9;
// document.write(`fahrenheit convert to celsius : <b> ${fahrenheit}*F is ${fahrenheitToCelsius}*C </b> <br>`);

//Q no 7

// let item1 = 650;
// let item1_quantity = 3;

// let item2 = 100;
// let item2_quantity = 7;

// let shoppingCharges = 100;

// document.write(`item1 is Price : ${item1}$ <br>`);
// document.write(`item1 is Quantity : ${item1_quantity} <br>`);

// document.write(`item2 is Price : ${item2}$ <br>`);
// document.write(`item2 is Quantity : ${item2_quantity} <br>`);
// document.write(`Shopping Charges : ${shoppingCharges} <br>`);

// let totalBill = (item1*item1_quantity) + (item2*item2_quantity) + shoppingCharges;
// document.write(`Total Bill of : ${totalBill} <br>`);

//Q no 8


// let totalMarks = 980;
// let obtainedMarks = 804;
// document.write("<b> Marks Sheet </b> <br> <br> ");
// document.write(`Total marks:${totalMarks} <br>`);
// document.write(`Marks obtained:${obtainedMarks} <br>`);
// document.write(`Percentage:${obtainedMarks * 100 / totalMarks}% <br> <br> <br>`);
 
//9)
// let usDollar = 10;
// let saudiRiyal = 25;
// document.write("<b> Currency in PKR </b> <br> <br> ");
// document.write(`Total Currency in PKR:${usDollar * 104.80 + 25 * 28} <br> <br> <br>`);

//10)
// let firstProgram = 5;
// let secondProgram = ((firstProgram + 5) * 10 ) / 2;
// document.write(`Program Result is:${secondProgram} <br> <br> <br>`);

//11)
// let currentYear = 2016;
// let birthYear = 1992;
// document.write("<b> Age Calculator </b> <br> <br> ");
// document.write(`Current Year:${currentYear} <br>`);
// document.write(`Birth Year:${birthYear} <br>`);
// document.write(`Your Age is :${currentYear - birthYear} <br> <br> <br>`);

//12)
// let radius = 20;
// let circumFerence = 2 * 3.142 * radius;
// let area = 3.142 * radius * radius;
// document.write("<b> The Geometrizer </b> <br> <br> ");
// document.write(`Radius of a circle:${radius} <br>`);
// document.write(`The circumference is:${circumFerence} <br>`);
// document.write(`The area is:${area} <br> <br> <br>`);

//13)
let favouriteSnack = "chocolate chip";
let currentAge = 15;
let maximumAge = 65;
let amountPerDay = 3;
let eatTotal = (maximumAge - currentAge) * 365 * amountPerDay;
document.write("<b> The Lifetime Supply Calculator </b> <br> <br> ");
document.write(`Favourite Snack:${favouriteSnack} <br>`);
document.write(`Current age:${currentAge} <br>`);
document.write(`Estimated Maximum Age:${maximumAge} <br>`);
document.write(`Amount of Snacks per day:${amountPerDay} <br>`);
document.write(`You will need ${eatTotal} ${favouriteSnack} to last you until the ripe old age of ${maximumAge} <br>`);