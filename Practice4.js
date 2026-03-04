const num1 = 10;
const num2 = 5;


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
    }
    return a / b;
  
}

const sumResult = add(num1, num2);
const subtractResult = subtract(num1, num2);
const multiplyResult = multiply(num1, num2);
const divideResult = divide(num1, num2);

console.log(`The result of ${num1} + ${num2} is ${sumResult}.`);
console.log(`The result of ${num1} - ${num2} is ${subtractResult}.`);
console.log(`The result of ${num1} * ${num2} is ${multiplyResult}.`);
console.log(`The result of ${num1} / ${num2} is ${divideResult}.`);