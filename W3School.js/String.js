// console.log("hellow world");
//
// 1:Note:******
// Strings created with single or double quotes works the same.
// There is no difference between the two.
//
//

// 2:can we use Quotes Inside a string?******
// You can use quotes inside a string, as long as they don't match the quotes surrounding the string: But there is a problem hear, Because strings must be written within quotes, JavaScript will misunderstand when we will creat a string using double quotes and ensert double quotes inside this string. so we can use Backslash(\) to solve this problem.

//
//EX:
// let answer1 = "It's alright";
// let answer2 = "He is called 'Johnny'";
// let answer3 = 'He is called "Johnny"';
// console.log(answer3);
//

//or:*****
//
// let text = 'We are the so-called "Vikings" from the north.';
// console.log(text);
//
// or:*****
//******* */ inserts a backslash in a string:********
// let text = "The character \\ is called backslash.";
// console.log(text);
//
//

//3: What is Template Strings ?
// Templates were introduced with ES6 (JavaScript 2016).
// Templates are strings enclosed in backticks (`This is a template string`).
// Templates allow single and double quotes inside a string:
//
//EX:
// let text =
// `The quick
// brown fox
// jumps over
// the lazy dog`;
// console.log(text);

// let text = `He's often called "Johnny"`;
// console.log(text);

// let y = new String("John");
// console.log(y);

// let tex = 'abdur "sahid" molla';
// console.log(tex);

let obj = {
  anme: "sahid",
  age: 23,
};
let obj2 = {
  anme: "sahid",
  age: 23,
};

let arr = [1, 2, 3, 4, 5];
let arr2 = [1, 2, 3, 4, 5];

console.log(arr == arr2);
console.log(obj == obj2);
