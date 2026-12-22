// Read both inputs; return null if either is empty
function getNumbers() {
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;
  if (a === "" || b === "") return null;
  return [parseFloat(a), parseFloat(b)];
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error: cannot divide by zero";
  return a / b;
}

function showResult(operation) {
  const result = document.getElementById("result");
  const nums = getNumbers();
  if (nums === null) {
    result.textContent = "Please enter both numbers.";
    return;
  }
  result.textContent = "Result: " + operation(nums[0], nums[1]);
}

document.getElementById("add").addEventListener("click", () => showResult(add));
document.getElementById("subtract").addEventListener("click", () => showResult(subtract));
document.getElementById("multiply").addEventListener("click", () => showResult(multiply));
document.getElementById("divide").addEventListener("click", () => showResult(divide));
