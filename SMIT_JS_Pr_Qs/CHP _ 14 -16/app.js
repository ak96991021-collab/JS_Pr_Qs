//Q no 1
// let students = [];
//Q no 2
// let info = [];
//Q no 3
// let names = ["Ali", 'Ahmed', 'Majid', 'Sameer', 'Basit'];
//Q no 4
// let marks = [80, 40, 78, 34, 83];
//Q no 5
// let isPass = [true, false, true, false, true];
//Q no 6
// let student1 = [names[0], marks[0], isPass[0]];

//Q no 7
// let qualification = ['SSC', 'HSC', 'BCS', 'BS', 'BCOM', 'MS', 'M.PHiL', 'PHD'];
// document.write(`<b> Qualifications ki misalein:</b> <br><br> 1) ${qualification[0]} – Matric <br> 2) ${qualification[1]} – Intermediate <br> 3) ${qualification[2]} – Bachelor of Computer Science <br> 4) ${qualification[3]} – Bachelor of Science <br> 5) ${qualification[4]} – Bachelor of Commerce<br> 6) ${qualification[5]} – Master of Science <br> 7) ${qualification[6]} – Master of philosophy <br> 8) ${qualification[7]} – Doctor of Philosophy `);



//Q no 8
// let students = ['Ali', 'Ahmed', 'Raza'];
// let score = [320, 460, 442];

// document.write(`score of ${students[0]} is ${score[0]}. Percentage: ${score[0]*100/500}% <br>`);
// document.write(`score of ${students[1]} is ${score[1]}. Percentage: ${score[1]*100/500}% <br>`);
// document.write(`score of ${students[2]} is ${score[2]}. Percentage: ${score[2]*100/500}% `);

//Q no 9

// let colorName = ['Orange', 'Purple', 'White'];
// let userColor = prompt("Enter your color Name Array Starting:");
// colorName.unshift(userColor);
// let userColor2 = prompt("Enter your color Name Array Ending:");
// colorName.push(userColor2);

// document.write(colorName, '<br>');
// //Extra 2 color add
// colorName.unshift('Gray', 'Brown');
// document.write(colorName, '<br>');

// //Index [0] Delete
// colorName.shift();
// document.write(colorName, '<br>');

// //Last Index Delete
// colorName.pop();
// document.write(colorName, '<br>');

// //Position Set Index color name ::
// let userColorName = prompt("Enter color name :: wait");
// let userColorPosition = +prompt(`This Color ${userColorName}:: Position set Index`);
// colorName.splice(userColorPosition, 0, userColorName);
// document.write(colorName, '<br>');

// //User Input Index to Select delete Items
// let userInd = +prompt("Enter Color Array Delete Index :: WAIT");
// let userDel = +prompt("Enter Delete Items");
// colorName.splice(userInd, userDel);
// document.write(colorName, '<br>');


//Q no 10

// let score = [220,120, 420, 320];
// document.write(`Score of Student: ${score} <br>`);

// let OrderedScore = score.sort();

// document.write(`Ordered Scores of Students: ${OrderedScore}`);

// Q no 11
// let cities = ['karachi', 'Islamabad', 'Lahore', 'Peshawar'];
// let userSelectedCities = [];

// let userSelectCity = +prompt(`1) karachi \n2) Islamabad \n3) Lahore \n4) Peshawar`);
// if (userSelectCity >= 1 && userSelectCity <= 4) {
//     userSelectedCities.push(cities[userSelectCity-1]);
// } else {
//     userSelectedCities.push("Correct Number Enter Again");
// }

// document.write(`Cities List <br> ${cities} <br>`);
// document.write(`User List <br> ${userSelectedCities} <br>`);

//Q no 12

// let cat = ['This ', 'is ' ,'my ', ' Cat'];
// document.write(`Array: ${cat} <br>`);
// let strCat = cat.join('');
// document.write(`String: ${strCat} <br>`);

//Q no 13
// let devices = ['Keyboard', 'Mouse', 'Printer', 'Monitor'];
// document.write(`Devices: ${devices} <br><br>`);

// for(let i = 0; i < devices.length; i++){
//     document.write(`Out : ${devices[i]} <br>`);
// }
//Q no 14

// let devices = ['Keyboard', 'Mouse', 'Printer', 'Monitor'];
// document.write(`Devices: ${devices} <br><br>`);

// let outOFF = [];
// for (let i = devices.length-1; i >= 0; i--) {
// outOFF.push(devices[i])
// }
// console.log(outOFF);

// for(let i = 0; i < outOFF.length; i++){
//     document.write(`Out : ${outOFF[i]} <br>`);
// }


//Q no 15

let phonesCollection = ['Apple', 'Samsung', 'Motorola', 'Nokia', 'Sony', 'Haier'];

let optionTag = ``;

for (let i = 0; i < phonesCollection.length; i++) {
    optionTag += `<option value='${phonesCollection[i]}'> ${phonesCollection[i]} </option>`;
}
document.write(`<select> ${optionTag} </select>`)    
