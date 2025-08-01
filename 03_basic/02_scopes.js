var a = 10;
let b = 20;
const c = 30;

// console.log(a);
// console.log(b);
// console.log(c);

// nested function scope //
function one() {
  const username = "salam";

  function two() {
    const website = "youtube";
    // console.log(username);
  }
  //   console.log(website);

  two();
}
one();

//
if (true) {
  const username = "salam";
  if (username === "salam") {
    const website = " youtube";
    // console.log(username + website);
  }
}

// +++++++++++++++ interesting ++++++++++++++++
// hoisting //
// console.log(addone(5));
// function addone(num) {
//   return num + 1;
// }

// console.log(addTwo(5));
// const addTwo = function (num) {
//   num + 2;
// };
