// PROJECT 5 — Chaining Map and Filter
// LEVEL: Intermediate

const toCelsius = (tempF) => Number((((tempF - 32) * 5) / 9).toFixed(2));
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

console.log('=== Warm Fahrenheit Days Converted to Celsius ===');
// WHAT: This filters temperatures above 70°F and then converts the remaining values.
// WHY: Chaining keeps related data steps together in one readable pipeline.
const warmCelsius = fahrenheit
  .filter((temp) => temp > 70)
  .map((temp) => toCelsius(temp));
console.log(warmCelsius);

console.log('=== Adult Names in Uppercase ===');
// WHAT: This keeps adults and then maps them to uppercase names.
// WHY: It shows that chaining works well with arrays of objects too.
const people = [
  { name: 'Amina', age: 17 },
  { name: 'Brian', age: 24 },
  { name: 'Chika', age: 31 },
];
const adultNames = people
  .filter((person) => person.age >= 18)
  .map((person) => person.name.toUpperCase());
console.log(adultNames);

console.log('=== Affordable Products with Tax ===');
// WHAT: This keeps products under $100 and then adds sales tax.
// WHY: It models how apps first narrow data and then transform what remains.
const products = [
  { name: 'Notebook', price: 6 },
  { name: 'Desk', price: 120 },
  { name: 'Lamp', price: 35 },
];
const affordableWithTax = products
  .filter((product) => product.price < 100)
  .map((product) => ({
    ...product,
    totalWithTax: Number((product.price * 1.075).toFixed(2)),
  }));
console.log(affordableWithTax);
