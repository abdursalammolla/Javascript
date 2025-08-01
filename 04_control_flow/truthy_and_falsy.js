// const userEmail = "salam@.ai";

// if (userEmail) {
//   console.log("Got user email");
// } else {
//   console.log("Don't have user email");
// }

// *** falsy value *** //
// EX:
// false, 0, -0, "",BigInt 0n, null, undefined, NaN

// *** truthy value *** //
// EX:
// "0", 'false', " ", [], {}, function (){}
//
// *** check Array is empty or not *** //
// const emptyArray = [];

// if (emptyArray.length === 0) {
//   console.log("Array is Empty");
// }

// *** check object is empty or not *** //
// const emptyObj = {};

// if (Object.keys(emptyObj)) {
//   console.log("Object is empty");
// }

// *** Nullish Coalescing operator (??): null undefined *** //

let val1;
// val1 = 5 ?? 10;
// val1 = null ?? 10;
// val1 = undefined ?? 10;
val1 = null ?? 10 ?? 20;

// console.log(val1);

//*** */ Terniart operator  ****//

// condition ? true : false
const price = 100;

price <= 80 ? console.log("less than 80") : console.log("more than 80");
