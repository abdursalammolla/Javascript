// for loop //
// 0 to 9
for (let index = 0; index < 10; index++) {
  const element = index;
  // console.log(element);
}

// 0 to 10
for (let index = 0; index <= 10; index++) {
  const element = index;
  // console.log(element);
}

//
for (let i = 0; i <= 10; i++) {
  const element = i;
  if (element == 5) {
    // console.log("5 is the best nimber");
  }
  // console.log(element);
}

//

for (let i = 1; i <= 10; i++) {
  // console.log(`Outer loop value/ Namta: ${i}`);
  for (let j = 1; j <= 10; j++) {
    // console.log(`Inner loop value ${j} and outer loop value ${i}`);
    // console.log(i + "*" + j + " = " + i * j);
  }
}
//

//
let myArray = ["salam", "sahid", "sakib"];
for (let index = 0; index < myArray.length; index++) {
  const element = myArray[index];
  //   console.log(element);
}

//
// **** break and continue ****** //

for (let index = 1; index <= 20; index++) {
  //   console.log(index);
  if (index == 5) {
    // console.log(`Detected 5`);
    break;
  }
  //   console.log(`Value of i is ${index}`);
}
//

//
for (let index = 1; index <= 20; index++) {
  //   console.log(index);
  if (index == 5) {
    // console.log(`Detected 5`);
    continue;
  }
  // console.log(`Value of i is ${index}`);
}

// Addition using for loop //
for (let i = 0; i <= 20; i++) {
  // console.log(`Addition :- ${i}`);
  for (let j = 0; j <= 20; j++) {
    // console.log(j + " + " + i + " = " + (j + i));
  }
}

// subtraction using fro loop //
for (let i = 0; i <= 10; i++) {
  // console.log(`Subtraction :- ${i}`);
  for (let j = 0; j <= 10; j++) {
    // console.log(`${j} - ${i} = ${j - i}`);
  }
}

let arr = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

for (let index = 0; index < arr.length; index++) {
  if (index == 5) {
    console.log("55555");
    break;
  }
  console.log(arr[index]);
}

for (let index = 0; index <= 10; index++) {
  // console.log(`${index}:- Namta`);
  for (let j = 0; j <= 10; j++) {
    // console.log(`${j} * ${index} = ${j * index}`);
  }
}

let myArr = ["salam", "molla", "abdur"];

console.log();
