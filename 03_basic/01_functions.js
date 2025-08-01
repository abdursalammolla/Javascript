// function defination //
function myName() {
  console.log("abdur");
  console.log("salam");
  console.log("molla");
}
myName; //ti's call Refrence //
//myName(); //it's call Execution //

// function addTwoNumbers(num1, num2) {
//   console.log(num1 + num2);
// }
// addTwoNumbers(3, 4);
// addTwoNumbers(3, "4");
// addTwoNumbers(3, "a");
// addTwoNumbers(3, null);
// const result = addTwoNumbers(3, 5);
// console.log("reault: ", result); //undefine//

function addTwoNumbers(num1, num2) {
  // console.log(num1 + num2);
  let reault = num1 + num2;
  // return reault;
  // return num1 + num2;
}
const result = addTwoNumbers(3, 5);
// console.log("Result:", result);
//
function loginUserMessage1(username) {
  if (!username) {
    console.log("please enter a username");
    return;
  }

  return ` ${username} just logged in`;
}

// console.log(loginUserMessage1("salam"));
// console.log(loginUserMessage1()); // output: undefined //

// //
function loginUserMessage(username = "saalm") {
  return ` ${username} just logged in`;
}
// console.log(loginUserMessage()); // output: salam just logged in //
// console.log(loginUserMessage("sam")); // output: sam just logged in //

// function calculateCartPrice(...num1) {
//   return num1;
// }
// console.log(calculateCartPrice(200, 400, 500));

// or//
// function calculateCartPrice(val1, val2, ...num1) {
//   return num1;
// }
// console.log(calculateCartPrice(200, 400, 500));
// or //
// function calculateCartPrice(val1, val2, ...num1) {
//   return val1 + val2;
// }
// console.log(calculateCartPrice(200, 400, 500));
//
//

//***** */ HOW TO ADD OBJECT INSIDE THE FUNCTION *******//

const user = {
  username: "salam",
  price: 199,
};

function handleobject(anyobjectname) {
  console.log(
    `user name is ${anyobjectname.username} and price is ${anyobjectname.price}`
  );
}
// handleobject(user);
//Or// another way to  pass this object //
// handleobject({
//   username: "salam",
//   price: 199,
// });

const myNewArray = [2, 3, 4, 5, 6];

function returnSeciondValue(getArray) {
  return getArray[1];
}
// console.log(returnSeciondValue(myNewArray));

// OR // another way to pass this array //
// console.log(returnSeciondValue([2, 30, 4, 5, 6]));
