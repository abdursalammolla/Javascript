// IF //
// *** Note:1:- if condition is true then internal code is execute but if condition is false then do not execute internal code.
//
// Example:-//
// if (true) {
//   console.log("salam");
// }
//
// if (false) {
//   console.log("salam");
// }
//
// const isUserLoggedIn = true;
// if (isUserLoggedIn) {
//   console.log("salam");
// }
//
// if (2 == "2") {
//   console.log("salam");
// }
//
// if (2 === "2") {
//   console.log("salam");
// }
//
// const temperature = 41;
// if (temperature < 50) {
//   console.log("Less then 50");
// }else{
// console.log("temperature is greater than 50");

// }

// <, >, <=, >=, ==, !=, ===, !==

// const score = 200;
// if (score > 100) {
//   let power = "fly";
//   console.log(`User power: ${power}`);
// }
// console.log(`User power: ${power}`);

// **** Shorthand Notation ****//
// **** Impleset scope **** mane: "ami dhoreniyechi eakhane scope ache"//

// const balance = 1000;

// if (balance > 500) console.log("test");

// ***** Nested if else *****//

// if (balance < 500) {
//   console.log("less than 500");
// } else if (balance < 750) {
//   console.log("less than 750");
// } else if (balance < 900) {
//   console.log("less than 900");
// } else {
//   console.log("less gretar than 900");
// }
// **** && (and operator) ***//
//**** && operator allows check multiple condation and if all condation are true  then it return true.

// **** && operator allows check multiple condation and if any of this condition are false then it return false.

// const userLoggedIn = true;
// const debitCard = true;
// const panCard = true;
// const panCard2 = true;

// if (userLoggedIn && debitCard && panCard && panCard2) {
//   console.log("Allow to buy course");
// }

//** || (OR operator) **//
// **** || operator allows check multiple condation and if all condation are true  then it return true. and if any of this condition are false still it return true.

const loggedInFromFacebook = false;
const loggedInFromEmail = false;
const loggedInFromGoogle = false;
const loggedInFromInstagram = true;

if (
  loggedInFromFacebook ||
  loggedInFromEmail ||
  loggedInFromGoogle ||
  loggedInFromInstagram
) {
  // console.log("User logged in");
}
