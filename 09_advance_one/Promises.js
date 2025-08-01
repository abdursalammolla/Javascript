// PROMISE:1
// const promiseOne = new Promise(function (resolve, reject) {
//   // Do an async task//
//   //DB calls, cryptography, network//
//   setTimeout(function () {
//     console.log("Async task is compelete");
//     resolve();
//   }, 1000);
// });

// promiseOne.then(function () {
//   console.log("promise consumed");
// });
//
////
// PROMISE:2
// new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     console.log("Async task 2");
//     resolve();
//   }, 1000);
// }).then(function () {
//   console.log("Async 2 resolved");
// });
//
//
// PROMISE:3
// const promiseThree = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve({ username: "salam", email: "chai@example.com" });
//   }, 1000);
// });
// promiseThree.then(function (user) {
//   console.log(user);
// });
//
//
// PROMISE:4
// const promiseFour = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = false;
//     if (!error) {
//       resolve({ username: "salam", password: 123 });
//     } else {
//       reject("ERROR: Somthing went wrong");
//     }
//   }, 1000);
// });
// promiseFour
//   .then((user) => {
//     console.log(user);
//     return user.username;
//   })
//   .then((myuser) => {
//     console.log(myuser);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("The promies either resolve or reject");
//   });
//
//
// PROMISE:5
// const promiseFive = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = false;
//     if (!error) {
//       resolve({ username: "javascrip", password: "123" });
//     } else {
//       reject("ERROR: JS went wrong");
//     }
//   }, 1000);
// });

// async function consumepromiseFive() {
//   try {
//     const responsns = await promiseFive;
//     console.log(responsns);
//   } catch (error) {
//     console.log(error);
//   }
// }
// consumepromiseFive();
//
//PROMIES:6
// async function getAllUser() {
//   try {
//     const respons = await fetch("https://fakestoreapi.com/products");
//     const data = await respons.json();
//     console.log(data);
//   } catch (error) {
//     console.log("E:", error);
//   }
// }
// getAllUser();
//
//Promis:7
// fetch("https://fakestoreapi.com/products")
//   .then((res) => {
//     return res.json();
//   })
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

setTimeout(() => {
  console.log("this is the first message");
}, 5000);
setTimeout(() => {
  console.log("this is the second message");
}, 3000);
setTimeout(() => {
  console.log("this is the third message");
}, 1000);

console.log("hello");
