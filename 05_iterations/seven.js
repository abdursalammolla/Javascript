// *** .Map *** //
const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// *** myNumbers of Array Every Elements Add 10 use- .Map() Method ***//
// const newNums = myNumbers.map((num) => num + 10);

// *** myNumbers of Array Every Elements Add 10 use- forEach() Method ***//
// const newNums = myNumbers.forEach((num) => {
//   console.log(num + 10);
// });

// *** Chaning method ***//
const newNums = myNumbers
  .map((num) => num * 10)
  .map((num) => num + 1)
  .filter((num) => num >= 40);
console.log(newNums);
