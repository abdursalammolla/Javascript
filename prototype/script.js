// console.log("salam");

let a = {
  name2: "salam",
  age: 23,
};

// console.log(a);

let b = {
  run: () => {
    alert("run");
  },
};

b.__proto__ = b;

b.__proto__ = {
  name: "sahin",
};

console.log(a.name);

// a.run();
// b.run();
