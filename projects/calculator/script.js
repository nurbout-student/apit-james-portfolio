const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");

let entry = "0";
let firstNumber = null;
let operation = null;
let newEntry = false;
let memory = 0;
let lastButton = "";

function updateDisplay() {
  display.textContent = entry;
}

function showNumber(value) {
  if (entry === "Error" || newEntry) {
    entry = "0";
    newEntry = false;
  }

  if (value === ".") {
    // Allow only one decimal point per number.
    if (!entry.includes(".")) {
      entry += ".";
    }
  } else if (entry === "0") {
    entry = value;
  } else {
    entry += value;
  }

  updateDisplay();
}

function clearCalculator() {
  entry = "0";
  firstNumber = null;
  operation = null;
  newEntry = false;
  updateDisplay();
}

function setResult(result) {
  if (!Number.isFinite(result)) {
    entry = "Error";
    firstNumber = null;
    operation = null;
  } else {
    // Reduce decimal rounding errors.
    entry = String(Number(result.toPrecision(12)));
  }

  newEntry = true;
  updateDisplay();
}

function calculate() {
  if (operation === null || firstNumber === null || entry === "Error") {
    return;
  }

  const secondNumber = Number(entry);
  let result;

  if (operation === "+") {
    result = firstNumber + secondNumber;
  } else if (operation === "−") {
    result = firstNumber - secondNumber;
  } else if (operation === "×") {
    result = firstNumber * secondNumber;
  } else if (operation === "÷") {
    if (secondNumber === 0) {
      result = NaN;
    } else {
      result = firstNumber / secondNumber;
    }
  }

  operation = null;
  firstNumber = null;
  setResult(result);
}

function chooseOperation(value) {
  if (entry === "Error") {
    return;
  }

  if (operation !== null && !newEntry) {
    calculate();
  }

  if (entry === "Error") {
    return;
  }

  firstNumber = Number(entry);
  operation = value;
  newEntry = true;
}

function handleButton(value) {
  if (/^[0-9.]$/.test(value)) {
    showNumber(value);
  } else if (["+", "−", "×", "÷"].includes(value)) {
    chooseOperation(value);
  } else if (value === "=") {
    calculate();
  } else if (value === "ON/C") {
    clearCalculator();
  } else if (value === "CE") {
    // Clear the current entry while keeping the operation.
    entry = "0";
    newEntry = false;
    updateDisplay();
  } else if (entry !== "Error") {
    if (value === "%") {
      setResult(Number(entry) / 100);
    } else if (value === "√") {
      setResult(Math.sqrt(Number(entry)));
    } else if (value === "+/−") {
      entry = String(-Number(entry));
      updateDisplay();
    } else if (value === "M+") {
      const nextMemory = memory + Number(entry);

      if (Number.isFinite(nextMemory)) {
        memory = nextMemory;
      }

      newEntry = true;
    } else if (value === "M−") {
      const nextMemory = memory - Number(entry);

      if (Number.isFinite(nextMemory)) {
        memory = nextMemory;
      }

      newEntry = true;
    } else if (value === "MRC") {
      // Press once to recall memory, twice to clear it.
      if (lastButton === "MRC") {
        memory = 0;
      }

      entry = String(memory);
      newEntry = true;
      updateDisplay();
    }
  }

  lastButton = value;
}

// Connect each calculator button to its function.
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleButton(button.textContent.trim());
  });
});

// Extra feature: keyboard support.
document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const keys = {
    "-": "−",
    "*": "×",
    "/": "÷",
    Enter: "=",
    Escape: "ON/C",
    Delete: "CE",
  };

  const value = keys[event.key] || event.key;

  if (
    /^[0-9.]$/.test(value) ||
    ["+", "−", "×", "÷", "="].includes(value) ||
    ["Escape", "Delete"].includes(event.key)
  ) {
    event.preventDefault();
    handleButton(value);
  } else if (event.key === "Backspace") {
    event.preventDefault();

    if (!newEntry && entry !== "Error") {
      entry = entry.slice(0, -1);

      if (entry === "" || entry === "-") {
        entry = "0";
      }

      updateDisplay();
    }
  }
});
