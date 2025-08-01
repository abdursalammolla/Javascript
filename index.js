//**** */

// if (true) {
//   var a = 10;
//   let b = 20;
//   const d = 30;

//   console.log(b);
// }
// console.log(a);

// console.log(element.textContent);

//***Add multiple string//***
// let str1 = "world";
// let str2 = "hello";
// let result = str1 + " " + str2;
// console.log(result);

//***Using concat()method of string//***
// let str3 = "hello";
// let str4 = "world";
// let result2 = str3.concat(" ", str4);
// console.log(result2);
//***substring of string//***
// let str = "abdur salam molla";
// let subString = str.substring(6, 11);
// console.log(subString);
//*** length of string***//
// let str = "abdur salam molla";
// console.log(str.length);
//*** uppercase or lowercase of string ***//
// let str = "abdur salam molla";
// console.log(str.toUpperCase());
// let str2 = "abdur salam molla";
// console.log(str2.toLowerCase());
//***Split of string***//
// let str = "Abdur Salam Molla";
// console.log(str.split(""));
//***Replace of string***//
// let str = "Hello world";
// console.log(str.replace("world", "javascript"));
//*** remove  trim of string***//
// let str = "           salam molla         ";
// console.log(str.trim());
//
//
//*** */
// try {
//   const result = someUndefineVariable + 10;
//   console.log(result);
// } catch (error) {
//   console.log("An error occurred:", error.message);
// }
//
//
//
// const myName = "salam";
// const myAge = 23;
// console.log("".concat(myName, " ", myAge));
//
//
//
// let myName = "Abdur salam molla";
// // let substring = myName.substring(6, 11);
// console.log(myName.split(" "));
//
//
//
//
// let myName = " Abdur salam molla ";
// console.log(myName.replace("molla", "mandal"));
//
//
//
// let myName = "      Abdur salam molla       ";
// console.log(myName.trim());
//

//
// try {
//   let myAge = 23 + " salam";
//   console.log(myAge);
// } catch (error) {
//   console.log("error:", error.message);
// } ///////////// //

//***  */

// let myAge = 22;
// let myName = "Samim";
// let array = [
//   { name: "Abdur salam molla", age: 22 },
//   { name: "Sakib", age: 14 },
//   { name: "Mahabur", age: 23 },
//   { name: "Sahid", age: 18 },
//   { name: "Samim", age: 20 },
// ];

// for (let i = 0; i < array.length; i++) {
//   if (array[i].age === myAge || array[i].name === myName) {
//     console.log(array[i]);
//   }
// }

// const myName = "rakesh";
// const data = [
//   {
//     name: "salam",
//     age: "23",
//   },
//   { name: "jahid", age: "23" },
//   {
//     name: "mahabur",
//     age: "24",
//   },
//   {
//     name: "rakesh",
//     age: "29",
//   },
//   {
//     name: "samim",
//     age: "20",
//   },
// ];
// for (let i = 0; i < data.length; i++) {
//   if (data[i].name === myName) {
//     return console.log(data[i]);
//   }
// }
//
//
// var MyName = "sahin";
// const a = [
//   { name: "salam", roll: 22, class: "xii", sec: "A" },
//   { name: "sahin", roll: 20, class: "xii", sec: "A" },
// ];
// for (let index = 0; index < a.length; index++) {
//   if (a[index].name === MyName) {
//     return console.log(a[index]);
//   }
// }
//
//
//
// const result = salam + 10;
// console.log(result);

///**** Name short form*** */

// *** My takenic ***//

// let a = ["Abdur Salam Molla", "Abu Sahid Molla"];
// for (let i = 0; i < a.length; i++) {
//   console.log(a[i].split(" ")[0].split("")[0]);
//   console.log(a[i].split(" ")[1].split("")[0]);
//   console.log(a[i].split(" ")[2].split("")[0]);
// }

// var a = [
//   { name: "Abdur Salam Molla" },
//   { name: "Abu Sahid Molla" },
//   { name: "Sakib Molla" },
// ];

// a.forEach((val) => {
//   console.log(
//     val.name.split(" ")[0].split("")[0],
//     val.name.split(" ")[val.name.split(" ").length - 1].split("")[0]
//     // val.name.split(" ")[0].split("")[0]
//   );
// });

//***QU.6- What are selectors in js ***//
// const elementById = document.getElementById("myDiv");
// console.log(elementById);
// elementById.innerHTML = "<h1>This is Hacked<h1/>";
// const elements = document.getElementsByClassName("myClass");
// for (let i = 0; i < elements.length; i++) {
//   console.log(elements[i].textContent);
// }
// console.log(select);
//***Q.7- what are the type of conditions ststements in js ****//
// let x = 5;
// if (5 > 10) {
//   console.log(1);
// } else if (x < 5) {
//   console.log(2);
// } else {
//   console.log(3);
// }
///
// let a = 10;
// let z = 10 > 20 ? "1" : "2";
// console.log(z);
//
// let x = 10;
// switch (x) {
//   case 1:
//     console.log("1");
//     break;
//   case 10:
//     console.log("2");
//     break;
//   default:
//     console.log("3");
//  break;
// }
//
///****for loop*****////
//
// let x = ["salam", "sahin", "sahid", "sakib"];
// for (let i = 0; i < x.length; i++) {
//   console.log(x[i]);
// }
//
// function num(a, b) {
//   let x = a + b;
//   return x;
// }
// result = num(5, 10);
// console.log(result);
//
// let a = 10;
// console.log(a > 9 ? "false" : "true");
// let a = 10;
// console.log(a > 11 ? 10 : 20);
// console.log(b);

//*** what is scope in js ***//

// let gol = "globalscope";

// greet();
// function greet() {
//   let func = "functionscope";
//   if (true) {
//     let block = "blockscope";

// console.log(func);
// console.log(block);
// console.log(gol);
// }
// console.log(func);
// console.log(gol);
// }
// console.log(gol);

//***short-circuit**** */

// let a = false && myfunction();
// console.log(a);
// let a = 10;
// console.log(a > 11 && a < 11);
// console.log(a > 11 || a < 11);
// let b = true || myfunction();
// console.log(b);
//

//**** what is operator precedence****//
// let a = 6;
// let b = 5;
// let c = 4;
// let d = 3;
// let result = a + (b / c) * d + (a - c);
// console.log(result);//
//
//
//
//***spread and rest*****/
//
// let name = "salam";

// console.log(...name);

//*** copying array ***/

// let b = [1, 2, 3];
// console.log([...b]);

// let a = [1, 2, 3];
// console.log(...[a]);

//*** Merging Array ***/
// let c = [1, 2, 3];
// let d = [4, 5, 6];
// console.log([...c, ...d]);
//*** */

// let a = [1, 2, 3, 4, 5];
// num(...a);
// function num(a, b, c, d, e) {
//   console.log(a + b + c + d + e);
// }
// }
//

// const a = [1, 2, 3, 4];
// sum(...a);
// function sum(a, b, c, d) {
//   console.log(a + b + c + d);
// }

//*** rest ***//
// display(1, 2, 3, 4, 5);

// function display(a, b, c, d, ...rest) {
//   console.log(rest);
// }

// or //

// function display(first, second, ...rest) {
//   console.log(first);
//   console.log(second);
//   console.log(rest);
// }

// num(1, 2, 3, 4, 5, 6, 7, 8, 9);

// function num(a, ...num) {
//   console.log(num);
// }

// or //

// myF(1, 2, 3, 4);
// function myF(a, b, c, ...rest) {
//   console.log(b);
//   //   console.log(S);
//   console.log(...rest);
// }

///***** Arrey method for getting element *****/

//*** IndexOf() **//
// let a = [1, 2, 7, 9, 5];

// let b = a.indexOf(3);
// console.log(b);

//** find() **/

// var a = confirm("do you like this website");
// alert(a);
// var b = prompt("enter your name");
// document.write(b);

// let month = 12;

// switch (month) {
//   case (month = 1):
//     console.log("january");
//     break;
//   case (month = 2):
//     console.log("february");
//     break;
//   case (month = 3):
//     console.log("march");
//     break;
//   case (month = 4):
//     console.log("april");
//     break;
//   case (month = 5):
//     console.log("may");
//     break;
//   case (month = 6):
//     console.log("june");
//     break;
//   case (month = 7):
//     console.log("july");
//     break;
//   case (month = 8):
//     console.log("august");
//     break;
//   case (month = 9):
//     console.log("september");
//     break;
//   case (month = 10):
//     console.log("octobor");
//     break;
//   case (month = 11):
//     console.log("november");
//     break;
//   case (month = 12):
//     console.log("december");
//     break;
//   default:
//     console.log("plese enter valid number");
//     break;
// }
//
// const a = [1, 2, 3, 4, 5];

// let d = a.find(num3);
// function num3(check) {
//   return check % 2 === 0;
// }
// console.log(d);

// let arra = [1, 2, 3, 4, 5];
// let aaa = arra.filter((num) => {
//   return num > 1;
// });
// console.log(aaa);

//**OR **//
// let c = a.find(function num(check) {
//   return check % 2 === 0;
// });
// console.log(c);

//** OR **//
// const b = a.find((num) => num % 2 === 0);
// console.log(b);

//** filter() **//
// const num = [1, 2, 3, 4, 5];
// const num2 = num.filter((e) => e % 2 === 0);
// console.log(num2);

//** OR **//

// const ab = [12, 22, 23, 24, 25, 26, 7];
// const ba = ab.filter(
//   (num) => num >= 10 && num % 2 === 0 && num <= 30 && num % 2 === 0
// );
// console.log(ba);

// const books = [
//   {
//     title: "Book One",
//     genre: "Fiction",
//     publish: 1981,
//     edition: 1999,
//   },
//   {
//     title: "Book Two",
//     genre: "Non-Fiction",
//     publish: 1992,
//     edition: 1900,
//   },
//   {
//     title: "Book Therr",
//     genre: "History",
//     publish: 1999,
//     edition: 1980,
//   },
//   {
//     title: "Book Four",
//     genre: "Non-Fiction",
//     publish: 1989,
//     edition: 1919,
//   },
//   {
//     title: "Book Five",
//     genre: "Science",
//     publish: 2009,
//     edition: 1980,
//   },
//   {
//     title: "Book Six",
//     genre: "Fiction",
//     publish: 1987,
//     edition: 2001,
//   },
//   {
//     title: "Book Seven",
//     genre: "History",
//     publish: 1986,
//     edition: 2000,
//   },
//   {
//     title: "Book Eight",
//     genre: "Science",
//     publish: 2011,
//     edition: 1996,
//   },
//   {
//     title: "Book Nine",
//     genre: "Non-Fiction",
//     publish: 1981,
//     edition: 2016,
//   },
//   {
//     title: "Book Teen",
//     genre: "Fiction",
//     publish: 1981,
//     edition: 1989,
//   },
// ];

// let UserBookes = books.filter((bk) => bk.genre === "History");
// UserBookes = books.filter((bk) => bk.publish >= "2000");
// UserBookes = books.filter((bk) => bk.edition >= "2000");
// console.log(UserBookes);

//** slice() **/

// const array = [1, 2, 3, 4, 5];

// const b = array.slice(1, 4);
// console.log(b);

//*** push()***//

// let a = [1, 2];

// a.push(3, 4);
// console.log(a);

//** concat()**//
// let b = [1, 2];
// let c = b.concat(3, 4);
// console.log(c);
// console.log(b);
//
//*** pop */
// let a = [1, 2, 3, 4];
// let b = a.pop();

// console.log(a);

// console.log(b);

//*** shift***/
// let a = [1, 2, 3, 4];
// let b = a.shift();
// console.log(a);
// console.log(b);
//
//*** splice** */

// let add = ["a", "b", "c", "d", "e"];
// let add = [1, 2, 3, 4, 5];

// add.splice(1, 3, 6, 7, 8);
// console.log(add);

// add.splice(1, 0, "x", "y");
// console.log(add);

// let rem = ["a", "b", "c", "d", "e"];
// rem.splice(1, 2);
// console.log(rem);

// let rep = ["a", "b", "c", "d", "e"];
// rep.splice(1, 2, "salam", "sahin");
// console.log(rep);
//
//** map** */
//
// let a = [1, 2, 3];
// let b = a.map((e) => e * 2);
// console.log(b);

// OR//

// let b = a.map(num);
// function num(num2) {
//   return num2 * 2;
// }
// console.log(b);

// ** OR **//
// let c = a.map(function myfun(num) {
//   return num * 2;
// });
// console.log(c);

//** forEach ***//

// let a = [1, 2, 3];
// a.forEach((e) => {
//   return e * 2;
// });
// console.log(a);

//OR //

// a.forEach(num);
// function num(num2) {
//   console.log(num2 + 2);
// }

// OR //

// a.map(function num(num2) {
//   console.log(num2 + 2);
// });
//

//
//*** what is reduce ***//
//
//
// const myNum = [1, 2, 3, 4, 5];

// const myTotal = myNum.reduce(function (acc, currval) {
//   console.log(`acc:${acc} and currval: ${currval}`);

//   return acc + currval;
// }, 0);
// console.log(myTotal);

///**OR **//
//** short form **//
// const total = myNum.reduce((acc, currval) => acc + currval, 0);
// console.log(total);

//*** sort **/

// let a = ["a", "d", "c", "b"];
// let b = [5, 3, 2, 4, 1];
// console.log(b.sort());

// a.sort();
// console.log(a);

//** reverse **/

// let a = ["a", "b", "c", "d"];
// a.reverse();
// console.log(a);

//** Array Distructuring */

// const fruits = ["apple", "banana", "orange"];

// const [a, b, c] = fruits;

// console.log(a);
// console.log(b);
// console.log(c);

//** Array-likeobject ***/
//** arguments **/

// sum(1, 2, 3);

// function sum() {
//   console.log(arguments);
//   console.log(arguments.length);
//   console.log(arguments[0]);
// }

//** string **/

// const a = "salam";
// console.log(a.length);
// console.log(a[0]);

// ** HTML collections **//

// var all = document.getElementsByClassName("myClass");
// // console.log(all);

// console.log(all.length);
// console.log(all[0]);
//
// var a = { name: "salam", length: 1 };
// console.log([...[a.name]]);

//
// ** How to convert an arrey-like object into an array**//

// const obj = {
//   0: "my name is salam",
//   1: "my brother name is sahid",
//   2: "my little brother name is sakib",
//   //   length: 3,
// };

// const array = Object.keys(obj).map((key) => obj[key]);
// console.log(array);

// var arraylike = { 0: "salam", 1: "sahin", 2: "samim", length: 3 };

//** Array.form() **//
//***key te number hole- Array.form() -a work korbe na//***/

// var array = Array.from(arraylike);
// console.log(array);

//** spread(...)**//
//**key te Name er gajai number hole spread a work korbe na***//

// console.log([...[arraylike]]);

//** Array.prototype.slice.call **//
//***key te number hole- Array.prototype.slice.call -a work korbe na//***/

// var array2 = Array.prototype.slice.call(arraylike);
// console.log(array2);

//
//
//***** Loops *****//
//
//** for loop**//
// let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let b = "hello";

// for (let i = 0; i < 5; i++) {
//   console.log(b);
// }

// for (let i = 0; i < 5; i++) {
//   console.log([i]);
// }

// ** while loop **//
// var j = 0;

// while (j < 5) {
//   console.log(j);
//   j++;
// }

// while ("a" == "a") {
//   console.log("hello");
//   break;
// }

//** do while loop **//

// let a = 0;

// do {
//   console.log(a);
//   a++;
// } while (a < 5);
//
// for (let i = 0; i < array.length; i++) {
//   const element = array[i];
// }
//** for of loop **//

// let i = [1, 2, 3, 4, 5];

// for (let j = 0; j < i.length; j++) {
//   console.log(i[j]);
// }

// for (let item of i) {
//   console.log(item);
// }

// i.forEach(function (item) {
//   console.log(item);
// });

// i.forEach(function (item) {
//   console.log(item);
// });

//*** for in loop**//

// let arr = {
//   name: "salam",
//   role: "developer",
// };

// for (let key in arr) {
//   console.log(arr[key]);
// }

// Object.values(arr).forEach((value) => {
//   console.log(value);
// });

// Object.values(arr).forEach((value) => {
//   console.log(value);
// });

//

//
///*** Function ***//
//
//
//**  Name Function VS Anonymous Function **//

//* Name Function *//

// function sum(a, b) {
//   return a + b;
// }
// console.log(sum(5, 3));

// ** Anonymous Function **//

// console.log(
//   (function (a, b) {
//     return a + b;
//   })(3, 2)
// );

//** callback function  **/

// function sayhello() {
//   console.log("hello");
// }

// function sayhi() {
//   console.log("hi..");
// }

// function add(num1, num2, callback) {
//   console.log(num1 + num2);
//   callback();
// }
//
// let a = 10;
// let b = 20;
// add(a, b, sayhello);
// add(a, b, sayhi);
// add(a, b, function () {
//   console.log("bey...");
// });

//** OR ((2 no.)) youtube channel  **//
//
//
// function processData(data) {
//   console.log("processing..." + data);
// }

// function deletData(data2) {
//   console.log("deleting..." + data2);
// }
// function getData(callback) {
//   callback("salam");
// }
// getData(processData);
// getData(deletData);
// getData(function () {
//   console.log("abdur");
// });
//
//
//
//*** main callback function ***//

// function addition(num1, num2) {
//   console.log(num1 + num2);
// }

// function substraction(num3, num4) {
//   console.log(num3 - num4);
// }

// function multiplication(num5, num6) {
//   console.log(num5 * num6);
// }

// function divition(num7, num8) {
//   console.log(num7 / num8);
// }

// function main(callback) {
//   callback(10, 5);
// }
// main(addition);
// main(substraction);
// main(multiplication);
// main(divition);
// main(function () {
//   console.log("salam");
// });
//
//
//*** higher order function in js ***//
// let b = 20;
// const c = 30;
// function add() {
//   return function () {
//     console.log("salma");
//   };
// }

// add()(); //1//
//or//
// const result = add(); //2//
// result();
//
//
//
//*** what is call, bind, and apply ***/

// let print = function (city, country) {
//   console.log(this.name + city + country);
// };

// let userDetails2 = {
//   name: "sahid",
//   age: 18,
//   designation: "student",
// };

// print.call(userDetails2, " kolkata");
// print.apply(userDetails2, [" kolkata", " india"]);
// let nnnn = print.bind(userDetails2, " kolkata", " india");
// nnnn();

// let userDetails = {
//   name: "salam",
//   age: 22,
//   designation: "student",
// };

// print.call(userDetails, " kerala");
// print.apply(userDetails, [" kerala", " india"]);
// let nnn = print.bind(userDetails, " kerala", " india");
// nnn();

// userDetails1.print.call(userDetails, " kolkata");

// let printDetails = function (hi) {
//   console.log(this.name + hi);
// };
// printDetails.call(userDetails, " HI.. I am from", " kolkata ", "india");
// printDetails.call(userDetails2, " HI.. I am from", " kolkata ", "india");

// printDetails.call(userDetails, [" HI.. I am from", " kolkata ", "india"]);
//
//

///

// const obj = {
//   name: "salam",
//   getname: function () {
//     return this.name;
//   },
// };
// console.log(obj.name);

// const obj2 = {
//   roll: 1,
//   name: "sahid",
//   __proto__: obj,
// };
// console.log(obj2.getname());

///
//

// let userDetails = {
//   name: "salam",
//   age: 23,
//   designation: "student",
//   printDetails: function (state, country) {
//     console.log(this.name + " " + state + " " + country);
//   },
// };

// userDetails.printDetails("kolkata", "india");
// // let printDetails = function (state, country) {
// //   console.log(this.name + " " + state + " " + country);
// // };

// // printDetails.call(userDetails, "kolkata", "india");

// let userDetails2 = {
//   name: "sahid",
//   age: 18,
//   designation: "student",
// };
// //function borrowing

// userDetails.printDetails.apply(userDetails2, ["kolkata", "india"]);
// // printDetails.call(userDetails2, "kolkata", "india");

// // printDetails.apply(userDetails2, ["kolkata", "india"]);

// //bind
// // let newfun = printDetails.bind(userDetails2, "kolkata", "india");
// // newfun();

// let userDetails3 = {
//   name: "sakib",
//   age: 15,
//   designation: "student",
// };

// userDetails.printDetails.apply(userDetails3, ["kolkata", "india"]);

//
//
// *** what are call, apply and bind methodes in js *** //
//
// let userDetails = {
//   name: "salam",
//   age: 23,
//   designation: "student",
//   printDetails: function (state, country) {
//     console.log(this.name + " " + state + " " + country);
//   },
// };

// userDetails.printDetails("kolkata", "india");

// let userDetails2 = {
//   name: "sahid",
//   age: 18,
//   designation: "student",
// };

// //**function borrowing**//
// //** call **//
// userDetails.printDetails.call(userDetails2, "kolkata", "india");

// //**apply **//
// userDetails.printDetails.apply(userDetails2, ["kolkata", "india"]);

// //**bind **//
// let newFun = userDetails.printDetails.bind(userDetails2);
// newFun();
//

//*** OR ***//

// let userDetails3 = {
//   name: "sakib",
//   age: 15,
//   designation: "student",
// };

// let printDetails = function (state, country) {
//   console.log(this.name + " " + state + " " + country);
// };

// //** call **//
// printDetails.call(userDetails3, "kolkata", "india");

// //**  Apply **//
// printDetails.apply(userDetails3, ["kolkata", "india"]);

// //** bind **//
// let newfun = printDetails.bind(userDetails3, "kolkata", "india");
// newfun();

// let userDetails4 = {
//   name: "samim",
//   age: 21,
//   designation: "student",
// };

// //** call **//
// printDetails.call(userDetails4, "kolkata", "india");

// //** apply **//
// printDetails.apply(userDetails4, ["kolkata", "india"]);

// //** bind **//
// let newfun2 = printDetails.bind(userDetails4, "kolkata", "india");
// newfun();

////////////// *** Template literals ***////////////////////////

// let fName = "salam";
// let lName = "molla";

// console.log(`${fName} ${lName}`);

// ***\

//******** */
// Object.keys(obj).forEach((prop) => {
//   console.log(prop + ":" + obj[prop]);
// });

// Object.values(obj).forEach((value) => {
//   console.log(value);
// });

// var element1 = document.getElementById("myElement1");
// console.log((element1.textContent = "<strong>salam</strong>"));
// console.log((element1.innerHTML = "<strong>salam</strong>"));

// // ** setAttribute **//
// var element = document.getElementById("myElement");

// element.setAttribute("data-info", "yourElement");
// console.log(element);

// // ** removeAttribute **//

// element.removeAttribute("data-info");

// console.log(element.setAttribute("data-info", "new value"));

// var person = {};

// person.name = "salam";
// console.log(person);

// for (let i = 10; i > 0; i--) {
//   console.log(i);
// }

//**** Local sotores ***//
// const button = document.getElementById("clickButton");
// const uname = document.getElementById("username");
// const myname = document.getElementById("myname");
// button.addEventListener("click", () => {
//   const value = uname.value;
//   localStorage.setItem("name", value);
//   location.reload();
// });
// window.addEventListener("load", () => {
//   const value = localStorage.getItem("name");
//   myname.innerHTML = value;
// });
// const person = {
//   name: "salam",
//   hobbies: ["football", "cricket"],
//   greet: function () {
//     console.log("hobbies:" + this.hobbies[0]);
//   },
// };
// console.log(person.name);
// console.log(person.hobbies[0]);
// person.greet();
//////////////////////////////////////////////////
// var day = "";
// var data = [
//   {
//     date: "2024-08-16",
//     days: 0,
//     id: "3d147dd1-d062-40d0-8af5-41ece6f44060",
//     name: "xhdbdbr",
//     type: "Practice",
//   },
//   {
//     date: "2024-08-19",
//     days: 3,
//     id: "d39248ac-7a36-49b8-97f9-7ec0d2fb64b6",
//     name: "final game",
//     type: "Games",
//   },
// ];
// console.log();
///////////////////////////////////////////////////
// const numberObj = new Number(1);
// console.log(typeof numberObj);
// const bigintObj = Object(1n);
// console.log(typeof bigintObj);
// const aaa = [1, 1, 1];
// console.log(typeof aaa);
/////
// const target = { a: "salam", b: "samim" };
// const source = { c: "sahin", d: "rakesh" };
// const returnedTarget = Object.assign(target, source);
// console.log(target);
// const o1 = { a: 1 };
// const o2 = { [Symbol("foo")]: 2 };
// const obj = Object.assign({}, o1, o2);
// console.log(obj); // { a : 1, [Symbol("foo")]: 2 } (cf. bug 1207182 on Firefox)
// Object.getOwnPropertySymbols(obj); // [Symbol(foo)]
///////
// const v1 = "abc";
// const v2 = true;
// const v3 = 10;
// const v4 = Symbol("foo");
// const obj = Object.assign({}, v1, null, v2, undefined, v3, v4);
// Primitives will be wrapped, null and undefined will be ignored.
// Note, only string wrappers can have own enumerable properties.
// console.log(obj); // { "0": "a", "1": "b", "2": "c" }

// let a = "Abdur salam molla";
// let b = "sahid";

// console.log(a.concat(" ", b));
// console.log(a.substring(6, 11));
// console.log(a.length);
// console.log(a.toLocaleUpperCase());
// console.log(a.toLowerCase());
// console.log(a.split(" "));
// console.log(a.replace("salam", "sahid"));[]

// const arraylikeobj = { a: "salam", b: "sahid", c: "sakib", length: 3 };

// const array = Object.keys(arraylikeobj).map((key) => key[arraylikeobj]);
// console.log(array);

// const arr = [...arraylikeobj];
// console.log(arr);
// var a = "tuesday";

// switch (a) {
//   case "monday":
//     console.log("no weekend");
//     break;
//   case "tuesday":
//   case "sunday":
//     console.log("weekend");
//     break;
//   default:
//     console.log("invalid");
//     break;
// }

// var year = 2007;

// if (year % 4 === 0) {
//   if (year % 100 === 0) {
//     if (year % 400 === 0) {
//       console.log("The year " + year + " is a leap year");
//     } else {
//       console.log("The year " + year + " is not a leap year");
//     }
//   } else {
//     console.log("The year " + year + " is a leap year");
//   }
// } else {
//   console.log("The year " + year + " is not a leap year");
// }

// const a = [{ name: "salam" }, { name: "sahid" }];
// a.forEach((e) => {
//   e.title = "molla";
// });
// console.log(a);

// for (let i = 0; i < 5; i++) {
//   console.log(i);
// }

// var person = {};
// person.name = "salam";
// person.age = 23;
// person.age = 24;
// delete person.age;
// console.log(person);
// console.log(person.name);

// for (let key in person) {
//   console.log(person[key]);
// }

// for (let prop in person) {
//   console.log(prop + ":" + person[prop]);
// }

// Object.keys(person).forEach((value) => {
//   console.log(value + ":" + person[value]);
// });

// var obj = {
//   a: 1,
//   b: {
//     na: "salam",
//     ag: 23,
//   },
// };
// var obj2 = JSON.parse(JSON.stringify(obj));
// // obj.a = 12;
// obj2.b.na = "kalam";

// console.log(obj);

// console.log(obj2);/

//*** recursion function ***//

// const recursion = (para) => {
//   if (para === 0 || para === 1) {
//     return 1;
//   }
//   return para * recursion(para - 1);
// };
// console.log(recursion(4));

//

//*** Event ***//

//*** What is Event *//

// let button = document.getElementById("myButton");
// console.log(button);

// button.addEventListener("click", handleClick);

// function handleClick() {
//   alert("Hello");
// }

//** What is Event Object **//

// let button = document.getElementById("myButton");
// console.log(button);

// button.addEventListener("click", handleClick);

// function handleClick(event) {
//   alert("Hello");

//   console.log("Event type:", event.type);
//   console.log("Target:", event.target);
// }

//** What is Event Delegation in js **//

// var ClickItems = document.getElementById("myItem");
// console.log(myItem);
// ClickItems.addEventListener("click", hendleItemClick);

// function hendleItemClick(event) {
//   var target = event.target;
//   console.log("click:", target.textContent);
// }

//** What is Event Bubbling in js **//

// let outer = document.getElementById("outer");
// let inner = document.getElementById("inner");
// let myButton = document.getElementById("button");

// outer.addEventListener("click", handleBubbling);
// inner.addEventListener("click", handleBubbling);
// myButton.addEventListener("click", handleBubbling);

// function handleBubbling(event) {
//   console.log("Bubbling:" + this.id);
// }

// *** How can you stop event propagation or event bubbling in js **//

// var outer = document.getElementById("outer");
// var inner = document.getElementById("inner");
// var myButton = document.getElementById("myButton");

// outer.addEventListener("click", handleBubbling);
// inner.addEventListener("click", handleBubbling);
// myButton.addEventListener("click", handleBubbling);

// function handleBubbling(event) {
//   console.log("Bubbling:" + this.id);
//   event.stopPropagation();
// }
////
////
////
////
////
////
///***** Selected as Frontend Intern | HTML, CSS, and JavaScript | ProCodrr Mock Interviews *****///
// var x = 20;
// console.log(x);
// x = 10;

// let a = [1, 2, 3, 4, 5];
// let b = a.filter((e) => e < 3);
// console.log(b);

//
//***convert number to string***//

// const num = [1, 2, 3, 4, 5];
// const a = num.map((e) => e.toString());
// console.log(a);

//or//
// let b = a.map((e) => e + "");
// console.log(b);
//
//***  */
// const num = [1, 2, 3, 4, 5];

// const a = { age: num };
// a.age = num;

// console.log(a);

//
//
//

// const num2 = [1, 2, 3, "a", "b", "c", 4, 5, 6];

//how to get thies output ["a", "b", "c", 1, 2, 3, 4, 5, 6]///

// const num2String = [];
// const num2number = [];

// num2.forEach((element) => {
//   if (typeof element === "string") {
//     num2String.push(element);
//   }
//   if (typeof element === "number") {
//     num2number.push(element);
//   }
// });

// console.log(num2String.concat(num2number));

// ** create OTP ** //

// function OTP(params) {
//   let otp = "";
//   otp = Math.floor(Math.random() * 9000 + 1000);
//   return otp;
// }
// console.log("your OTP is", OTP());

//
// var str = "abdur salam molla";

// var rename2 = str.split(" ").map((e) => {
//   return e.split("").reverse().join("");
// });
// console.log(rename2.join(" "));
//

//
///
//
//
///
//
//
//
//
//
/// ***/ callback function in js ***//

// function add2() {
//   console.log("hello");
// }

// function add3() {
//   console.log("hi..");
// }

// function add(a, b, callback) {
//   console.log(a + b);
//   callback();
// }
// let a = 3;
// let b = 2;
// add(a, b, add2);
// add(30, 20, add3);
// add(30, 20, function () {
//   console.log("bey...");
// });
//
//

// const a = [1, 2, 3, 4, 5];
// for (let val of a) {
//   console.log(val);
// }

// const obj = {
//   name: "salam",
//   age: 23,
//   city: "kolkata",
//   countrey: "india",
// };

// for (let key in obj) {
//   console.log(obj[key].name);
// }

// let input = document.querySelector("#input");
// let button = document.querySelector("#button");
// let h2 = document.querySelector("h2");
// let but = document.querySelector("button2");

// button.addEventListener("click", function () {
//   let result = eval(input.value);
//   console.log(result);
//   h2.innerHTML = result;
// });

// function greet(name = "salam") {
//   console.log(`hello ${name}`);
// }
// greet();
// greet("sakib");

// let button = document.querySelector("#but");

// button.addEventListener("click", function () {
//   alert("Hello !");
// });

// let button2 = document.querySelector("#but2");

// button2.addEventListener("mouseover", function () {
//   alert("Hello !!");
// });

// let button3 = document.querySelector("#but3");

// button3.addEventListener("keydown", function () {
//   alert("Hello !!!");
// });
//

// let button4 = document.querySelector("#but4");

// button4.addEventListener("keyup", function () {
//   alert("Hello !");
// });
//

// let button5 = document.querySelector("#but5");

// button5.addEventListener("submit", function () {
//   alert("Hello !");
// });
//
//

// let button6 = document.querySelector("#but6");

// button6.addEventListener("focus", function () {
//   alert("Hello !");
// });

//
//

// let button7 = document.querySelector("#but7");

// button7.addEventListener("blur", function () {
//   alert("Hello !");
// });
//
//
//
// let button8 = document.querySelector("#but8");

// button8.addEventListener("change", function () {
//   alert("Hello !");
// });
//
//
// let button9 = document.querySelector("#but9");

// button9.addEventListener("load", function () {
//   alert("Hello !");
// });
//
///

// let button10 = document.querySelector("#but10");

// button10.addEventListener("resize", function () {
//   alert("Hello !");
// });

// try {
//   let getData = fatch("https://fakestoreapi.com/products");
//   console.log(getData);
// } catch (error) {
//   console.log("error:", error.message);
// }

// const obj = {
//   name: "salam",
//   age: 23,
//   add: {
//     vill: "pabankati",
//     po: "bithari",
//   },
// };
// const obj2 = {
//   name: "salam",
//   age: 23,
// };

// const shallowcopy = (obj.add.vill = "bithari");
// console.log("vill" + ": " + shallowcopy);
// console.log(obj.hasownproperty("name"));
// console.log(obj.name !== undefined);
