class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    return a / b;
  }
}

const calc = new Calculator();

const sum = calc.add(14, 41);
const difference = calc.subtract(174, 32);
const product = calc.multiply(47, 50);
const quotient = calc.divide(125, 7);

console.log("14 + 41 =", sum);
console.log("174 - 32 =", difference);
console.log("47 * 50 =", product);
console.log("125 / 7 =", quotient);
