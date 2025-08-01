//array//
// we define two type of array //

const myArr = [1, 2, 3, 4, 5, 6, 7];
const myHeros = ["shaktiman", "hulk"];
// another way to define an array //
const myArr2 = new Array(1, 2, 3, 4, 5);

// console.log(myArr[6]);

// Array methods //

// myArr.push(8);
// myArr.pop();

// myArr.unshift(0);
// myArr.shift();
// console.log(myArr);

// console.log(myArr.includes(6)); // check this vale are present or not
// console.log(myArr.indexOf(6)); // check whitch position this number has present
// console.log(myArr.includes(6)); // chak this vale are present or not
// console.log(myArr.indexOf(9)); // out put is "-1"

// const newArr = myArr.join(); //

// console.log(myArr);
// console.log(newArr);
// console.log(typeof myArr);
// console.log(typeof newArr);
//
// slice, splice //
// console.log("A", myArr);
const myn1 = myArr.slice(1, 3);

// console.log(myn1);
// console.log("B", myArr);

const myn2 = myArr.splice(1, 3);
// console.log("C", myArr);
// console.log(myn2);
