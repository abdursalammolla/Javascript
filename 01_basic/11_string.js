const name = "salam";

const number = 50;

// console.log(name + " " + number); //

// console.log(`${name} ${number}`);

const gameName = new String("salam-asm-com");
const gameName2 = new String(123);

// console.log(typeof gameName); // out: object //

// console.log(typeof gameName2); // out: object //

//? access proto //
// console.log(gameName.__proto__); // out: {} //

// console.log(gameName.length); // out: 13 //
// console.log(gameName.toUpperCase()); // out: SALAMM //
// console.log(gameName.toLowerCase()); // out: salamm //
// console.log(gameName.charAt(1)); // out: a //
// console.log(gameName.indexOf("a")); // out: 1 //

let myNmae = "Abdur Salam";
// console.log(myNmae);
// console.log(myNmae.toUpperCase());
// console.log(myNmae.toLowerCase());
// console.log(myNmae.slice(6, 11));
// console.log(myNmae.slice(-6, 11));
// console.log(myNmae.substring(6, 11));
// console.log(myNmae.substring(-6, 11));
console.log(myNmae.charAt(4));
// console.log(myNmae.indexOf("a"));
// console.log(myNmae.trim());

const url = "https://salam.com/salam%20molla";

// console.log(url.replace("%20", "_"));

// console.log(url.includes("sunday"));

// console.log(gameName.split("-"));

const sentence = "The quick brown fox jumps over the lazy dog.";

// console.log(sentence.at(3));

let text = "how are you doing today";

// let myarray = text.split(" ");
let myarray = text.split(" ", 3);
// console.log(myarray);
//
// <-------------------------------------------------->
//************>> ALL STRING METHOD <<**************//
// <----------------------------------------------->

const myName = "salam";
// console.log(myName.anchor());
console.log(myName.at(2));
