// var fun1 = function (name) {
//   console.log("My Name Is " + name);
//   var c = "molla";
//   return function (b) {
//     return b + name + c;
//   };
// };
// var stor = fun1("salam ");
// console.log(stor("Abdur "));

// let obj = {
//   name: "salam",
//   age: 23,
//   address: {
//     vill: "pabankati",
//     postoff: "bithari",
//     block: "sawarupnagar",
//   },
// };

// const deep1 = Object.assign({}, obj);
// deep1.address.block = "ssssss";
// console.log(obj);

// console.log(deep1);

// console.log((deep1.block = "ssssssssss"));

///
///
///

// const deep2 = JSON.parse(JSON.stringify(obj));

// console.log((deep2.block = "ssssss"));

// console.log(deep2);

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const arr2 = arr.slice(0, 10);
// console.log(arr2);

// const arr4 = arr3.slice(1, 4);
// console.log(arr4);

// for (let i = 1; i < arr3.length; i++) {
//   console.log(arr3[i]);
// }
//
///
//
//
///
///
//
//
///
///

///
// const arr5 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", ""],
//   ["", "", "", ""],
// ];

// const arr6 = [
//   [
//     "salam",
//     "age",
//     "years",
//     "month",
//     "date",
//     "village",
//     "ps",
//     "",
//     "",
//     "",
//     "",
//     "",
//   ],
// ];

// const arr7 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
// ];

// const arr8 = [
//   ["salam", "4", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
// ];
//
//
//
///
///
///
////

// const arr5 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""], // should be deleted (only non-empty strings)
//   ["salam", "24", "55", "bithari", "ps", "", "", ""], // should be kept (contains both strings and numbers)
//   ["", "", "", "", "", "", ""], // should be kept (only empty strings)
//   ["", "", "", "", "", "", ""], // should be kept (only empty strings)
//   ["", "", "", "", ""], // should be kept (only empty strings)
//   ["", "", "", ""], // should be kept (only empty strings)
// ];

// // Function to check if an array contains only non-empty strings
// const containsOnlyNonEmptyStrings = (arr) =>
//   arr.every((el) => typeof el === "string" && el !== "");

// // Function to check if an array contains both strings and numbers
// const containsStringsAndNumbers = (arr) =>
//   arr.some((el) => typeof el === "string") &&
//   arr.some((el) => typeof el === "number");

// // Function to check if an array contains only empty strings
// const containsOnlyEmptyStrings = (arr) => arr.every((el) => el === "");

// // Filter the array based on the specified conditions
// const filteredArr5 = arr5.filter((arr) => {
//   return containsStringsAndNumbers(arr) || containsOnlyEmptyStrings(arr);
// });

// console.log(filteredArr5);
//
///
////
//
///
//
//
// //
// const arr9 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", ""],
//   ["", "", "", ""],
// ];
// //
// ///
// ///
// //
// ////
// // Convert numerical strings to numbers, leave non-numeric strings unchanged
// const convertedArray = arr9.map((item) => {
//   // Check if the item is a valid number (ignoring empty strings)
//   return isNaN(item) || item === "" ? item : Number(item);
// });

// console.log(convertedArray);
// // Output: ["salam", 24, 55, "bithari", "ps", "", "", ""]

// //
// //
// ///
// ///
// ///
// //
// const arr10 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", ""],
//   ["", "", "", ""],
// ];

// // Convert numerical strings to numbers, leave non-numeric strings and empty strings unchanged
// const convertedArr9 = arr10.map((innerArray) =>
//   innerArray.map((item) => {
//     // Check if item is a valid number, and convert it, else return the item as is
//     return isNaN(item) || item === "" ? item : Number(item);
//   })
// );

// // console.log(convertedArr9);
// //
// //
// //
// //
// ///
// // Function to check if an array contains only non-empty strings
// const containsOnlyNonEmptyStrings = (arr) =>
//   arr.every((el) => typeof el === "string" && el !== "");

// // Function to check if an array contains both strings and numbers
// const containsStringsAndNumbers = (arr) =>
//   arr.some((el) => typeof el === "string") &&
//   arr.some((el) => typeof el === "number");

// // Function to check if an array contains only empty strings
// const containsOnlyEmptyStrings = (arr) => arr.every((el) => el === "");

// // Filter the array based on the specified conditions
// const filteredArr5 = arr5.filter((arr) => {
//   return containsStringsAndNumbers(arr) || containsOnlyEmptyStrings(arr);
// });
//
///
///
///
///
///
///
//
///

// const arr9 = [
//   ["salam", "age", "years", "month", "date", "village", "ps", ""],
//   ["salam", "24", "55", "bithari", "ps", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", "", "", ""],
//   ["", "", "", "", ""],
//   ["", "", "", ""],
// ];

// // Step 1: Convert numeric strings to numbers
// const convertedArr9 = arr9.map((innerArray) =>
//   innerArray.map((item) => {
//     return isNaN(item) || item === "" ? item : Number(item);
//   })
// );

// // Step 2: Filter the array based on the specified conditions
// const filteredArr9 = convertedArr9.filter((innerArray) => {
//   const hasOnlyEmptyStrings = innerArray.every((el) => el === "");
//   const hasStringsAndNumbers =
//     innerArray.some((el) => typeof el === "string") &&
//     innerArray.some((el) => typeof el === "number");
//   //   const hasOnlyStrings = innerArray.every(
//   //     (el) => typeof el === "string" && el !== ""
//   //   );

//   // Keep if:
//   // 1. It contains both strings and numbers
//   // 2. It contains only empty strings
//   return hasOnlyEmptyStrings || hasStringsAndNumbers;
// });

// console.log(filteredArr9);
//
///
////
///
////
///
///
//
///
// const a = (num1, num2) => {
//   var a = 10;

//   console.log(num1 + num2);

//   b = () => {
//     console.log(a);
//   };
//   return b();
// };
// const c = a(10, 20);
// c();

// userDetails.userTwo.call(userTwo);
// const initialValue = 1;
// const arr2 = arr.reduce((accumulator, currentValue) => {
//   return accumulator + currentValue;
// }, initialValue);
// console.log(arr2);
//
// ///
// let x = 3;
// let y = ++x;
// console.log(x);
// console.log(y);
//
//
//
// const score = 120;
// console.log(score);
// console.log(score.toFixed(1));

// const balance = new Number(100);
// console.log(balance);
// console.log(balance.toString().length);
// console.log(balance.toFixed(2));
//
//
//
// function add(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }
// const one = add(2);
// const two = one(2);
// console.log(two(2));
// console.log(add(2)(2)(2));

//
///
//
//
//
//
//
//or
// const obj = {
//   name: "salma",
//   age: 23,
// };
// const obj2 = {
//   name: "sahin",
//   age: 24,
// };

// const obj3 = Object.assign({}, obj, obj2);
// console.log(obj3);

// const obj4 = { ...obj, ...obj2 };
// console.log(obj4);

// const uniqueNumber = new Set();
// uniqueNumber.add(1);
// uniqueNumber.add(2);
// uniqueNumber.add(3);
// uniqueNumber.add(4);
// uniqueNumber.add(5);
// uniqueNumber.add(6);
// uniqueNumber.add(7);
// uniqueNumber.add(8);
// uniqueNumber.add(9);
// uniqueNumber.add(10);

// console.log(uniqueNumber.delete(10));
// console.log(uniqueNumber);

//
//
//map obj//

// const arr = [1, 2, 3, 3, 3, 4, 5, 6, 7, 8, 9, 10];
// console.log(new Set(arr));

// const userDetails = new Map();
// userDetails.set("name", "salam");
// userDetails.set("name2", "sakib");
// userDetails.set("name3", "sahid");
// userDetails.set("name4", "sabir");
// userDetails.set("name5", "sahil");
// userDetails.set("name6", "sahin");
// console.log(userDetails.delete(name2));
// console.log(userDetails.size);
// console.log(userDetails);

//1//
// console.log("name" in obj);
// console.log("city" in obj);
//2//
// console.log(obj.name !== undefined);

// for (let prop in obj) {
//   console.log("1 " + prop + " : " + obj[prop]);
// }

// Object.keys(obj).forEach((p) => {
//   console.log(p + " : " + obj[p]);
// });

// const uniqueNumber = new Set();

// uniqueNumber.add("2");
// uniqueNumber.add("3");
// uniqueNumber.add("3");
// uniqueNumber.add("4");
// uniqueNumber.add("5");
// uniqueNumber.add("5");
// uniqueNumber.add("6");
// console.log([...uniqueNumber]);
//
///
///
///

///
///

// const obj = {
//   name: "salam",
//   age: 23,
// };
// const obj2 = {
//   name: "sahid",
//   age: 18,
// };
// const obj3 = {
//   name: "sakib",
//   age: 16,
// };
// const a = function (distic, city) {
//   console.log("my name is " + this.name + "," + " i am from" + distic, city);
// };
// const newcall = a.bind(obj, " north 24 P.G", " westbengal");
// newcall();
// const newcall2 = a.bind(obj2, " dilhi", "bihar");
// newcall2();
// const newcall3 = a.bind(obj3, " mumbai", "rajasthan");
// newcall3();
// a.apply(obj, [" kolkata"]);
// a.apply(obj2, [" dilhi"]);
// a.apply(obj3, [" mumbai"]);
// a.call(obj, " kolkata");
// a.call(obj2, " dilhi");
// a.call(obj3, " mumbai");
//
///
///

// const promiesFour = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = false;
//     if (!error) {
//       // console.log("aync task is complete");
//       resolve({ username: "salam", age: "23" });
//     } else {
//       reject("Error: somthing went wrong");
//     }
//   }, 1000);
// });
// promiesFour
//   .then(function (user) {
//     console.log(user.username, user.age);
//   })
//   .catch(function (error) {
//     console.log(error);
//   })
//   .finally(function () {
//     console.log("promise resolve or reject");
//   });
//
//
//
// const promiseSix = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = true;
//     if (!error) {
//       resolve({ usenname: "salam", age: "23" });
//     } else {
//       reject("ERROR: somthing went wrong");
//     }
//   }, 1000);
// });

// async function promisconsume() {
//   try {
//     const respons = await promiseSix;
//     console.log(respons.usenname);
//   } catch (error) {
//     console.log(error);
//   }
// }
// promisconsume();

// promiseSix
//   .then(function (user) {
//     console.log(user.usenname);
//   })
//   .catch(function (error) {
//     console.log(error);
//   })
//   .finally(function () {
//     console.log("promise resolve or reject");
//   });
//
///
//
//
//
// async function getAllData() {
//   try {
//     const response = await fetch("https://fakestoreapi.com/products");
//     // console.log(response);
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log("ERROR:", error);
//   }
// }
// getAllData();
//
///
///
////
// fetch("https://fakestoreapi.com/products")
//   .then(function (response) {
//     return response.json();
//   })
//   .then(function (data) {
//     console.log(data);
//   })
//   .catch(function (error) {
//     console.log(error);
//   });

// fetch("https://fakestoreapi.com/products")
//   .then((response) => {
//     // return response.json();
//     console.log(response.json());
//   })
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log("ERROR:", error);
//   });

//++++++++++++++++++++++++++++++Math++++++++++++++++++=+++++++++

// console.log(Math.abs(-4));
// console.log(Math.round(4.4));
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.5));
// console.log(Math.floor(4.5));
// console.log(Math.min(4, 2, 3, 4, 5));
// console.log(Math.max(4, 2, 3, 4, 5));
//
//
//

// console.log(Math.floor(Math.random() * 10) + 1);

// console.log(Math.floor(Math.random() * 10));
// console.log(Math.ceil(Math.random() * 10) + 1);
//
//
// console.log(Math.random() * 10 + 1);

// const min = 10;
// const max = 20;
// console.log(Math.floor(Math.random() * (max - min + 1)) + min);
//
//
// let myData = new Date();
// console.log(myData.toString());
// console.log(myData.toDateString());
// console.log(myData.toLocaleString());
//
// let myData2 = new Date(2024, 11, 15, 12, 55, 55);

// console.log(myData2.toLocaleString());
//
// let myDate3 = new Date("2024-01-14");
// console.log(myDate3.toLocaleString());
//
// let myTimeStamp = Date.now();
// console.log(myTimeStamp);
//
//++++++arry de-structuring++++++++
// let fruites = ["apple", "banna", "orange"];

// let [one, two, three] = fruites;
// console.log(one);
//
//

// var arr = [
//   {
//     name: "abdur salam molla",
//   },
//   {
//     name: "abu sahid molla",
//   },
// ];
// // console.log(arr);
// arr.forEach((value) => {
//   console.log(
//     value.name.split(" ")[0].split("")[0],
//     value.name.split(" ")[value.name.split("").length - 1].split("")[0]
//   );
// });
//
//
///
