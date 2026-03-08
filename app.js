// document.getElementById("count-el").innerText = 5;

// let count = 0
// count = count + 1
//

let count = 0;

let countEl = document.getElementById("count-el");
let incrementBtn = document.getElementById("increment-btn");
let decrementBtn = document.getElementById("decrement-btn");
let saveBtn = document.getElementById("save-btn");
let saveEl = document.getElementById("save-el");

incrementBtn.addEventListener("click", function () {
  count = count + 1;
  countEl.innerText = count;
});

decrementBtn.addEventListener("click", function () {
  count = count - 1;
  countEl.innerText = count;
});

saveBtn.addEventListener("click", function () {
  let countStr = count + " - ";
  saveEl.textContent += countStr;
  countEl.textContent = 0;
  count = 0;
});
