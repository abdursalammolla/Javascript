const user = {
  username: "salam",
  login: 8,
  singnedIn: true,

  getUserDetails: function () {
    // console.log("Got user details from database");
    // console.log(this.username);
    // console.log(this);
  },
};

// console.log(user.username);
// console.log(user.getUserDetails());
// console.log(this);

// **** Constructor function ****//

// const promiseOne = new Promise(); // new is a Constructor function //

function User(username, loginCount, isLoggedIn) {
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn;

  this.greeting = function () {
    console.log(`Wellcome ${this.username}`);
  };
  // return this;
}

// const userOne = new User("salam", 12, true);
// const userTwo = new User("sahid", 11, false);
// console.log(userOne);
// console.log(userTwo);

const userThree = new User("sakib", 13, true);
console.log(userThree.greeting());
