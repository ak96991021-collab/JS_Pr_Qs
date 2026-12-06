//Q no 1
// let a = 10;

// document.write(`Result: <br>`);
// document.write(`The Value of a is: ${a} <br>`);
// document.write(`............................. <br>`);
// document.write(`The Value of ++a is: ${++a} <br>`);
// document.write(`Now Value of a is: ${a} <br>`);
// document.write(`............................. <br>`);
// document.write(`The Value of a++ is: ${a++} <br>`);
// document.write(`Now Value of a is: ${a} <br>`);
// document.write(`............................. <br>`);
// document.write(`The Value of --a is: ${--a} <br>`);
// document.write(`Now Value of a is: ${a} <br>`);
// document.write(`............................. <br>`);
// document.write(`The Value of a-- is: ${a--} <br>`);
// document.write(`Now Value of a is: ${a} <br>`);

//Q no 2

// let a = 2;
// let b = 1;
//     result =   1   -   0  + 1  +  1
// let result = --a - --b + ++b + b--; //3

// document.write(`a is : ${a} <br>`);
// document.write(`b is : ${b} <br>`);
// document.write(`Result is : ${result}`);

//Q no 3

// let user = prompt("Enteer Your name :");
// document.write("Username : " + user);

//Q no 4  //Miss out PDF

//Q no 5

// let num = +prompt("Enter Multiplication Table :");

// if (num > 0 || num === Number) {
//     document.write(`${num} x 1 = ${num * 1} <br>`);
//     document.write(`${num} x 2 = ${num * 2} <br>`);
//     document.write(`${num} x 3 = ${num * 3} <br>`);
//     document.write(`${num} x 4 = ${num * 4} <br>`);
//     document.write(`${num} x 5 = ${num * 5} <br>`);
//     document.write(`${num} x 6 = ${num * 6} <br>`);
//     document.write(`${num} x 7 = ${num * 7} <br>`);
//     document.write(`${num} x 8 = ${num * 8} <br>`);
//     document.write(`${num} x 9 = ${num * 9} <br>`);
//     document.write(`${num} x 10 = ${num * 10}`);
  
// } else {
//     num = 5;
//   document.write(`Default Table is : ${num} <br>`);
//   document.write(`${num} x 1 = ${num * 1} <br>`);
//   document.write(`${num} x 2 = ${num * 2} <br>`);
//   document.write(`${num} x 3 = ${num * 3} <br>`);
//   document.write(`${num} x 4 = ${num * 4} <br>`);
//   document.write(`${num} x 5 = ${num * 5} <br>`);
//   document.write(`${num} x 6 = ${num * 6} <br>`);
//   document.write(`${num} x 7 = ${num * 7} <br>`);
//   document.write(`${num} x 8 = ${num * 8} <br>`);
//   document.write(`${num} x 9 = ${num * 9} <br>`);
//   document.write(`${num} x 10 = ${num * 10}`);
// }

//Q no 6

let student = prompt('Enter your Name :');
let eng = +prompt("Enter Enlish marks :");
let phy = +prompt("Enter Physics marks :");
let math = +prompt("Enter Math marks :");

let perSubject = 100;

let engPercentage = (eng * 100) / perSubject;
let phyPercentage = (phy * 100) / perSubject;
let mathPercentage = (math * 100) / perSubject;

let totalPercentage = (eng + phy + math) * 100 / 300;

document.write(`<b><mark> ${student} Total Marks : </mark></b> <br>`);
document.write(`
    <table border="2px solid">
    <tr>
    <th>Subject</th>
    <th>Total Marks</th>
    <th>Obtained Marks</th>
    <th>Percentage</th>
    </tr>

  <tr>
    <td>English</td>
    <td>${perSubject}</td>
    <td>${eng}</td>
    <td>${engPercentage}%</td>
    </tr>
  <tr>
    <td>Physics</td>
    <td>${perSubject}</td>
    <td>${phy}</td>
    <td>${phyPercentage}%</td>
    </tr>
  <tr>
    <td>Math</td>
    <td>${perSubject}</td>
    <td>${math}</td>
    <td>${mathPercentage}%</td>
    </tr>
  <tr>
    <th>Result :</th>
    <th>${perSubject * 3}</th>
    <th>${eng + phy + math}</th>
    <th>${Math.round(totalPercentage)}%</th>
    </tr>

    </table>
    `);