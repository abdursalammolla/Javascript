const user = {
  username: "salam",
  price: 999,
  welcomeMessage: function () {
    console.log(`${this.username}, welcome to website `);
    console.log(this);
  },
};

// user.welcomeMessage();
// user.username = "sam";
// user.welcomeMessage();

// console.log(this); // out: {} //

// function chai() {
//   let username = "salam";
//   console.log(this.username);
// }
// chai();

// const cahi = function () {
//   let username = "salam";
//   console.log(this.username);
// };
// chai();

const cahi = () => {
  let username = "salam";
  console.log(this);
};
// cahi();

// ARROW FUNCTION //
// const addTwo = (num1, num2) => {
//   return num1 + num2;
// };
// console.log(addTwo(2, 3));

//****/ implicit return *****//
// const addTwo = (num1, num2) => num1 + num2;
//*** */ explicit return ****//
// const addTwo = (num1, num2) => {
//   return num1 + num2;
// };
// console.log(addTwo(2, 3));

// const addTwo = (num1, num2) => ({
//   username: "salam",
// });
// console.log(addTwo(2, 3));
