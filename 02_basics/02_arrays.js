const marvel_heros = ["thor", "ironman", "spiderman", "hulk"];
const dc_heros = ["superman", "flash", "batman", "wanderwomen"];

// marvel_heros.push(dc_heros);
// console.log(marvel_heros);
//

// let allHeros = marvel_heros.concat(dc_heros);
// console.log(allHeros);
//
const newallheros = [...marvel_heros, ...dc_heros];
// console.log(newallheros);
//
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];

const real_another_array = another_array.flat(Infinity);
// console.log(real_another_array);

//*** */ convert a string into an array
// console.log(Array.isArray("salam"));

const name = "salam";
// console.log(Array.from(name));
// console.log(Array.from({ name: "salam" })); // interesting

// *** convert multiple number and string  into an array
let score1 = 100;
let score2 = "200";
let score3 = "300";
// console.log(typeof score1);

// console.log(Array.of(score1, score2, score3));
