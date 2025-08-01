let myDate = new Date();

// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
// console.log(typeof myDate);
//
let myCreatedDate = new Date(2023, 0, 23);
// console.log(myCreatedDate);

// let myCreatedDate = new Date(2023, 0, 23, 12, 0, 33);
// console.log(myCreatedDate.toLocaleString());

// let myCreatedDate = new Date("01-14-2023");
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now(); //return current date//

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Date.now() / 1000);
// console.log(Math.floor(Date.now() / 1000));

let newDate = new Date();
// console.log(newDate);
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay() + 1);

let day = `${newDate.getDay() + 1}`;
// console.log(day);

let obj = newDate.toLocaleString("default", {
  weekday: "long",
});
// console.log(obj);
/////////
/////////
/////////
/////////
/////////
/////////
/////////
/////////
