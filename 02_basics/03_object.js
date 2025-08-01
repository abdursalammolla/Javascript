// singleton //
// Object.create
// object literals //

const mySym = Symbol("key1");

const jsUser = {
  name: "salam",
  "full name": "Abdur Salam Molla",
  [mySym]: "mykey1",
  age: 18,
  location: "kolkata",
  email: "salam@google.com",
  isLoggedIn: false,
  lastLoginDays: ["Monday", "Saturday"],
};
// acces to object//

// console.log(jsUser.email);
// console.log(jsUser["email"]);
// console.log(jsUser["full name"]);
// console.log(jsUser[mySym]);

// modify of object //
// console.log((jsUser.email = "salam@chatgpt.com"));
// console.log(jsUser);
// Do not modify the object value //
// Object.freeze(jsUser);
// console.log((jsUser.email = "salam@microsoft.com"));

jsUser.greeting = function () {
  console.log("hello JS user");
};
jsUser.greetingTwo = function () {
  console.log(`hello JS user, ${this.name}`);
};
console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());
