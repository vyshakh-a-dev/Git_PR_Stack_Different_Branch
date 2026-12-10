let count = 0;

const countDisplay = document.getElementById("count");
const incrementButton = document.getElementById("inc");
const decrementButton = document.getElementById("dec");

incrementButton.addEventListener("click", () => {
  count += 1;
  countDisplay.textContent = count;
});

decrementButton.addEventListener("click", () => {
  count -= 1;
  countDisplay.textContent = count;
});
