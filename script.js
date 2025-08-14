const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput;
}

function calculate() {
  try {
    const result = eval(currentInput);
    currentInput = result.toString();
  } catch (e) {
    currentInput = "Error";
  }
  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-key");

    if (key === "C") {
      currentInput = "";
    } else if (key === "←") {
      currentInput = currentInput.slice(0, -1);
    } else if (key === "=") {
      calculate();
      return;
    } else {
      if (currentInput === "Error") currentInput = "";
      currentInput += key;
    }

    updateDisplay();
  });
});

document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789+-*/.=BackspaceEnterEscape";

  if (!allowedKeys.includes(e.key)) return;

  if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } else if (e.key === "Escape") {
    currentInput = "";
  } else {
    if (currentInput === "Error") currentInput = "";
    currentInput += e.key;
  }

  updateDisplay();
});
