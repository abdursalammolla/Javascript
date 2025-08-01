// Stack(primitive), Heap(Non-primitive)//

let myName = "salam";
let anotherName = myName;
anotherName = "sahid";

// console.log(anotherName);
// console.log(myName);

let obj = {
  name: "salam",
  age: 23,
  email: "salam@12molla",
};

let anotherObj = obj;
anotherObj.name = "sahid";

// console.log(anotherObj);
// console.log(obj);

let myobj = {
  name: "salam",
  age: 23,
};

let anotherObj2 = myobj;
anotherObj2.name = "molla";
console.log(anotherObj2);
console.log(myobj);
