// const numbers = [1, 2, [6,7], 4, 5];

// // let num1 = numbers[0]
// // let num2 = numbers[1]
// // let num3 = numbers[2]
// // let num4 = numbers[3]
// // let num5 = numbers[4]

// // destructuring

// let [num1, num2, [pehlaWala,dosraWala] , num4,num5] = numbers;
// console.log(num1);
// console.log(num1);
// console.log(num2);
// console.log(dosraWala);
// console.log(num4);
// console.log(num5);
// console.log(num6);

// destructuring in objects

// const student1 = {
//   studentName: "Tayyaba",
//   "my course": "web",
//   city: "kiranchi",
//   hobbies: ["scrolling", "sleeping", "tanesunying", "skincaring", "cooking"],
// };

// dot notation
// bracket notation
// console.log(student1["my course"]);

// let studentKaName = student1.studentName
// console.log(studentKaName);

// let {studentName:teacherName,city,hobbies:[farigh1,farigh2,farigh3]} = student1
// console.log(farigh3);

// default paramaters

// function declaration
// function sum(num1, num2 = 5) {
//   //paramters
//   console.log(num1 + num2); //2+undefined
// }

// sum(2, 10); //arguments

// function expression

// let sum = function (num1,num2) {
//   console.log(num1 + num2);
// };

// sum(1,2)

// arrow function / lamba function / flat function

// let total = 0 //11
// // rest paramters
// let sum = (...numbers) => {
//   for (let i = 0; i < numbers.length; i++) {
//      total = total + numbers[i] //10+ 1
//   }
// };
// sum(5, 5, 1, 5, 5, 5, 5);
// console.log(total);

// primitive vs non primitive / reference data type

// primitive data types
// string
// numbers
// boolean
// null
// undefined
// symbol
// biginit

// non primitives / reference data types
//  arrays
// objects
// functions

// mutable ---> jo chez change hote rehte ha
// immutable -- > jo change nh hote
// let studentKaName = "Tayyaba".toUpperCase();

// let badlGya = studentKaName.toLowerCase()

// console.log(studentKaName);
// console.log(badlGya);

// numbers

// let num1 = 10.246546565465;

// num1.toFixed(2);

// console.log(num1);

// reference

// const colors = ["pink", "purple", "yellow"];
// console.log(colors.length);

// // colors[2]  = "blue";

// // traditional / for of

// for (let index in colors) {
//   console.log(colors[index]);
// }

// console.log(colors);

const student1 = {
  studentName: "Tayyaba",
  "my course": "web",
  city: "kiranchi",
  hobbies: ["scrolling", "sleeping", "tanesunying", "skincaring", "cooking"],
};


// for in 

for(let key in student1){
    console.log(key);
    
}


// const arr = Object.values(student1);

// console.log(student1.length);

// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// console.log("hello");
