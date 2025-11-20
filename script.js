const counterEl = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const toggleDarkBtn = document.getElementById("toggle-dark");

let count = 0;

// Update tampilan
function render() {
  counterEl.textContent = count;
}

increaseBtn.addEventListener("click", () => {
  count++;
  render();
});

decreaseBtn.addEventListener("click", () => {
  count--;
  render();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});

// Fitur tambahan: Toggle Dark Mode
toggleDarkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
