const math = require('./math');

const args = process.argv.slice(2);

if (args.length !== 3) {
    console.log('Usage: node calculator.js <operation> <num1> <num2>');
    process.exit(1);
}

const operation = args[0];
const num1 = parseFloat(args[1]);
const num2 = parseFloat(args[2]);

if (isNaN(num1) || isNaN(num2)) {
    console.log('Please provide valid numbers.');
    process.exit(1);
}

let result;

switch (operation) {
    case 'add':
        result = math.add(num1, num2);
        break;
    case 'subtract':
        result = math.subtract(num1, num2);
        break;
    case 'multiply':
        result = math.multiply(num1, num2);
        break;
    case 'divide':
        result = math.divide(num1, num2);
        break;
    default:
        console.log('Invalid operation. Use add, subtract, multiply, divide.');
        process.exit(1);
}

console.log('Result:', result);
