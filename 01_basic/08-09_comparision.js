// **************COMPARISON****************
// ++++++++++++++++++++++++++++++++++++++++++++++++

// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);

// console.log("2" > 1);
// console.log("02" > 1);

// console.log(null > 0);
// console.log(null < 0);
// console.log(null == 0);
// console.log(null === 0);
// console.log(null >= 0); // because js convert "null" to "0";// EX: below line //
//EX: start //
// console.log(0 >= 0);
//EX: end //
// console.log(null <= 0); // same thing line number 17 js convert "null" to "0"//
// console.log(null == "");
// console.log(null >= "");
// console.log(null <= "");
// console.log(null >= "  ");
// console.log(null <= "  ");

// console.log(undefined > 0);
// console.log(undefined < 0);
// console.log(undefined == 0);
// console.log(undefined === 0);
// console.log(undefined >= 0);
// console.log(undefined <= 0);
//+++++++++++++++++++++++++++++++++++++++/++++++++++ //
// //

//****** */ primitive *********//

// 7 types: String, Number, Boolearn, null, undefined, symbol, BigInt

const score = 100;
const scoreValue = 100.2;

const isLoggedIn = false; // boolearn //
const outsideTemp = null; // null //
let userEmail; // undefined //

const id = Symbol("123");
const anotherId = Symbol("123");
// console.log(id === anotherId); // false //

// array //
let myArray = [1, 2, 3, 4, 5];

// console.log(typeof myArray); //out: object //

let myObj = {
  name: "salam",
  age: 23,
};

// console.log(typeof myObj);//out: object //

const myFunction = function () {
  // console.log("hello world");
};

// console.log(typeof myFunction);//out: function //

//

//⭐⭐⭐⭐HOW MANY DATA TYPE OF JS (TYPEOF)//
// premetive data type (typeof) //
let num = 1; // out: number //
console.log(typeof num);

let str = "1"; // out: string //
console.log(typeof str);

let bool = true; // out: boolean //
console.log(typeof bool);

let bool2 = false; // out: boolean //
console.log(typeof bool2);

let uullValur = null; // out: object//
console.log(typeof uullValur);

let undefineValue = undefined; // out: undefine //
console.log(typeof undefineValue);

// NONE PREMETIVE DATATYPE (TYPEOF)//

let array = [1, 2, 3, 4, 5]; // out: object //
console.log(typeof array);

let obj = {
  name: "salam",
  age: 24,
};
console.log(typeof obj); //out: object //

let myfun = function () {
  // console.log("salam");
};
myfun();
console.log(typeof myfun); //out: function //
