// for of loop //

const arr = [1, 2, 3, 4, 5];

for (const num of arr) {
  //   console.log(num);
}

const greeting = "Hello world!";
for (const greet of greeting) {
  //   console.log(`Each char is ${greet}`);
}

// *** Maps *** //

const map = new Map();
map.set("IN", "India");
map.set("USA", "United States of America");
map.set("FR", "france");
map.set("IN", "India");
// console.log(map);

for (const [key, value] of map) {
  // console.log(key, ":-", value);
}

const myObj = {
  game1: "NFS",
  game2: "Spiderman",
};

// for (const [key, value] of myObj) {
//   console.log(key, ":-", value);
// } ❌Not work//

//
//
//
//
//
//

const arr2 = [1, 2, 3, 4, 5, 6];

for (const num of arr2) {
  // console.log(num);
}

const grr = "hello world";
for (const num2 of grr) {
  if (num2 === " ") {
    continue;
  }
  // console.log(num2);
}

// maps //
