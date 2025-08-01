let inputs = document.getElementById("inp");
// console.log(inputs);

let display = document.querySelector(".display");
// console.log(display);

function add() {
  if (inputs.value == "") {
    alert("please enter task");
  } else {
    let newEle = document.createElement("ul");
    newEle.innerHTML = `${inputs.value} <span class="material-symbols-outlined">
delete
</span>`;
    display.appendChild(newEle);
    inputs.value = "";
    newEle.querySelector("span").addEventListener("click", remove);
    function remove() {
      newEle.remove();
    }
  }
}
