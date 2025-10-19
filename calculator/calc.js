const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function formatExpression(expression) {
  // Convert percentage to division by 100
  return expression.replace(/%/g, '/100');
}

function calculate() {
  try {
    let expression = display.value;

    // Format for percentage
    expression = formatExpression(expression);

    // Evaluate safely
    let result = eval(expression);

    // Handle undefined or invalid results
    if (isNaN(result) || result === Infinity) {
      display.value = 'Error';
    } else {
      display.value = result;
    }

  } catch (err) {
    display.value = 'Error';
  }
}

function calculateSquareRoot() {
  try {
    let expression = formatExpression(display.value);
    let result = Math.sqrt(eval(expression));
    if (isNaN(result)) throw Error;
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

function powerSquare() {
  try {
    let expression = formatExpression(display.value);
    let result = Math.pow(eval(expression), 2);
    if (isNaN(result)) throw Error;
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}
