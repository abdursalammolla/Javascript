//++++++++ IIFE ++++++++=//

// (function name() {
//   console.log("salam");
// })();

// ((name) => {
//   console.log("abdur" + " " + name);
// })("salam");
//
//
// var day = 5;
// switch (day) {
//   case 1:
//     console.log("sun");
//     break;
//   case 2:
//     console.log("mon");
//     break;
//   case 3:
//     console.log("tues");
//     break;
//   case 4:
//     console.log("thirs");
//     break;
//   case 5:
//     console.log("wed");
//     break;
//   case 6:
//     console.log("eri");
//     break;
//   case 7:
//     console.log("sat");
//     break;

//   default:
//     break;
// }
//
//
//
// let i = 0;
// while (i <= 10) {
//   console.log(`value of i is ${i}`);
//   i = i + 2;
// }
//
////
// let books = [
//   { title: "book One", genre: "ffff", publish: 1900, edition: 2000 },
//   { title: "book Two", genre: "gggg", publish: 1901, edition: 2001 },
//   { title: "book Three", genre: "hhhh", publish: 1902, edition: 2002 },
//   { title: "book Four", genre: "iiii", publish: 1903, edition: 2003 },
//   { title: "book Five", genre: "jjjj", publish: 1904, edition: 2004 },
// ];

// let want = books.filter((item) => {
//   return item.edition === 2000;
// });
// console.log(want);
//
///
//
// //spread
// let a = [1, 2, 3, 4, 5];
// console.log([...a]);

// let b = [1, 2, 3, 4, 5];
// let c = [6, 7, 8, 9, 10];

// console.log([...b, ...c]);

// let d = [1, 2, 3, 4, 5];

// all(...d);
// function all(a, b, c, d, e) {
//   console.log(a + b + c + d + e);
// }

// //rest

// add(1, 2, 3, 4, 5);
// function add(a, b, ...restargument) {
//   console.log(a + b, restargument);
// }

//

// let a = [1, 2, 3, 4, 5];

// let b = a.indexOf(2);
// console.log(b);

// const arr = [1, 2, 3, 4, 5];

// let c = arr.indexOf(3);
// console.log(c);
//
// const name = ["salam", "sahid", "sakib", "sahin"];

// const [a, b, c, d] = name;

// console.log(d);

// const obj = {
//   name: "salam",
//   name2: "sahin",
// };

// const { name: x, name2: y } = obj;
// console.log(x);
//
// console.log(Math.floor(Math.random() * 10) + 1);

// const months = ["25", "100"];
// months.sort();
// console.log(months);

// // let b2 = b.reverse();

// const months2 = ["Jan", "Feb", "Mar", "Apr"];
// let c = months2.toSorted();
// console.log(months2);

// console.log(c);
//
// const q1 = ["Jan", "Feb", "Mar"];
// const q2 = ["Apr", "May", "Jun"];
// const q3 = ["Jul", "Aug", "Sep"];
// const q4 = ["Oct", "Nov", "May"];

// const year = [...q1, ...q2, ...q3, ...q4];
// console.log(year);

// const numbers = [23, 55, 21, 87, 56];
// let maxValue = Math.max(...numbers);
// let minValue = Math.min(...numbers);
// console.log(maxValue);
// console.log(minValue);
//
// const cars = ["BMW", "Volvo", "Mini"];
// let text = "";

// for (let x of cars) {
//   text += x + " ";
// }
// console.log(text);
//
let text = "How are you doing today?";
// const myArray = text.split(" ");
// console.log(myArray);

const myArray = text.split(" ", 3);
console.log(myArray);
