//***  conversion string to number ***// ✅

let score = 33;

// console.log(typeof score); // out: number //
// console.log(score); //out: 33; //

let a = "33";

// console.log(typeof a); // out: string//
// console.log(a); // out: 33

let aa = Number(a);
// console.log(typeof aa); // out: number//
// console.log(aa); // out: 33 //

//or//
let b = "salam";

// console.log(typeof b); // out: string //
// console.log(b); // out: salam //

let bb = Number(b);
// console.log(typeof bb); //out: number //
// console.log(bb); //out:NaN //

//or//
//*********---Not conversion string to number ********// ❌
let c = "33abc";
// console.log(typeof c); //out: string //
// console.log(c); // out: 33abc //

let cc = Number(c);
// console.log(typeof cc); // out: number//
// console.log(cc); //out: NaN//

let d = null;
// console.log(typeof d); //out: object//
// console.log(d); // out: null //

let ddd = toString(d);

// console.log(typeof ddd); //out: string//
// console.log(ddd); //out: [object Undefined]//

let dd = Number(d);
// console.log(typeof dd); // out: number //
// console.log(dd); //out: 0//

let e = undefined;
// console.log(typeof e); // out: undefine //
// console.log(e); //out: undefine //

let ee = Number(e);
// console.log(typeof ee); // out: number //
// console.log(ee); // out: NaN//

//-------********** Node convert Number **********-------//
//"33" => convert 33//
//"33abc" => convert NaN//
/***/ // true => convert 1//
/***/ // false => 0//
/***/ // null (typeof) => object //
/***/ // null => convert_number 0 //
/***/ // undefine(typeof) => undefine //
/***/ // undefine convert_number => NaN //

//***************  conversion number to string ****************//
let f = 15;
// console.log(typeof f); // out: number //

let g = String(f);
// console.log(typeof g); //out: string //
// console.log(g); //out: 15 //

//-------************- conversion Boolean **********----------//

let num = 1;
let boolean = Boolean(num);
// console.log(boolean); //out: true //
//or //
let num2 = 0;
let boolean2 = Boolean(num2);
// console.log(boolean2); //out: false //
//or //
let myName = "salam";
let boolean3 = Boolean(myName);
// console.log(boolean3); //out: true //

let myName1 = "";
let boolean0 = Boolean(myName1);
// console.log(typeof boolean0); // boolean //
// console.log(boolean0); //out: false //

let boolean00 = Boolean(typeof myName1);
// console.log(typeof boolean6); //out: boolean //
// console.log(boolean00); //out: true ///❌❌❌w

// let boolean00 = Number(typeof myName1);
// console.log(boolean00); //out: 0 //

let myName3 = " ";
let boolean5 = Boolean(myName3);
// console.log(boolean5); //out: true //

let boolean7 = Number(myName3);
// console.log(boolean7); // out: 0 //

// console.log(boolean6); //out: 1 //

//--------************* Boolean NODE **************---------//
// 1 => true;//
// 0 => false;//
// "salam" => true;//
// "" => false;//
// " " => true;//

let someNumber = 33;

let stringNumber = String(someNumber);
// console.log(stringNumber);
// console.log(typeof stringNumber);
//

//
//
//
// /
//
// //
// //
//
//
//
//
//
//
// // ******************** Operations **************************//

let value = 5;
let negValue = -value;
// console.log(negValue);

let str1 = "hello";
let str2 = " salam";
let str3 = str1 + str2;
// console.log(str3);

// importent ⭐⭐⭐ //
// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2); //output:122//
// console.log(1 + 2 + "2"); //output:32//

// ********** CONVERT STRING TO NUMBER USING + OPERATOR *********//
// console.log(+true); // output : 1;//
// console.log(+"1"); // output : 1;//
let plus = +"2";
// console.log(typeof plus);
// console.log(plus);

// console.log(+false); // output : 0;//
// console.log(+""); // output : 0;//
// console.log(+" "); // output : 0;//

// console.log(2 + 2);
// console.log(2 - 2);
// console.log(2 * 2);
// console.log(2 ** 4);
// console.log(8 / 6);
// console.log(2 % 3);
// console.log(3 % 2);

let gameCounter = 100;
++gameCounter;
// console.log(gameCounter);

let x = 1;
let y = x++;
// console.log(x);
// console.log(y);

let z = 1;
let s = ++z;
// console.log(z);
// console.log(s);

/////

//
//
