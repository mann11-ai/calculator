const display = document.getElementById("display");
let expression = "";

function updateDisplay() {
  display.textContent = expression === "" ? "0" : expression;
}

function appendValue(value) {
  const operators = "+-*/%";
  const lastChar = expression.slice(-1);

  // don't start with an operator (except minus for negative numbers)
  if (expression === "" && operators.includes(value) && value !== "-") {
    return;
  }

  // replace the last operator if two operators are pressed in a row
  if (operators.includes(value) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1) + value;
    updateDisplay();
    return;
  }

  // don't allow two dots in the same number
  if (value === ".") {
    const parts = expression.split(/[+\-*/%]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes(".")) {
      return;
    }
  }

  expression += value;
  updateDisplay();
}

function clearDisplay() {
  expression = "";
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (expression === "") {
    return;
  }

  // only allow numbers and basic operators
  if (!/^[0-9+\-*/%.\s]+$/.test(expression)) {
    display.textContent = "Error";
    expression = "";
    return;
  }

  try {
    const result = Function('"use strict"; return (' + expression + ")")();

    if (!isFinite(result)) {
      display.textContent = "Can't divide by 0";
      expression = "";
      return;
    }

    expression = String(Math.round(result * 1e10) / 1e10);
    updateDisplay();
  } catch (error) {
    display.textContent = "Error";
    expression = "";
  }
}

// keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ("0123456789.+-*/%".includes(key)) {
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
