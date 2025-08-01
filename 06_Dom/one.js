// ****** Selector getElementById ******///
//1. ** How to get ID of DOM Element **//
// const heading = document.getElementById("title").id;
// console.log(heading);

//2. ** How to get Classname of DOM Element **//
// const heading = document.getElementById("title").className;
// console.log(heading);

//3. ** How to get Attribute of DOM Element **//
// const heading = document.getElementById("title").getAttribute("id");
// const heading = document.getElementById("title").getAttribute("class");
// console.log(heading);

//4. ** How to set Attribute of DOM element ** //
// const heading = document
//   .getElementById("title")
//   .setAttribute("class", "test heading");
// console.log(heading);

//5.** How to Add style of DOM Element ** //
// const heading = document.getElementById("title");
// heading.style.backgroundColor = "green";
// heading.style.borderRadius = "10px";
// console.log(heading);

//6. ** How to get TextContent of DOM element ** //
// const heading = document.getElementById("title").textContent;
// console.log(heading);

// const heading = document.getElementById("title").innerHTML;
// console.log(heading);

// const heading = document.getElementById("title").innerText;
// console.log(heading);

//******* querySelector ********//

// const myul = document.querySelector("ul");
// const addstyle = myul.querySelector("li");
// addstyle.style.backgroundColor = "green";
// // ** How to change textContent of DOM Element **//
// addstyle.textContent = "five";
// console.log(addstyle);

//******* querySelectorAll ********//

// const tempLilist = document.querySelectorAll("li")[0];
// tempLilist.style.color = "green";
// console.log(tempLilist);

// const tempLilist = document.querySelectorAll("li");
// tempLilist.forEach((li) => {
//   li.style.backgroundColor = "green";
// });

//*** How to change HTMLcollection from Array  */
const myLi = document.getElementsByClassName("list-item");
const myConvertedArray = Array.from(myLi);
myConvertedArray.forEach((li) => {
  li.style.color = "red";
});
// console.log(myConvertedArray);
// console.log(myLi);
