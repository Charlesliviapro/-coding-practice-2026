// PROJECT 2 — Map Introduction
// LEVEL: Beginner

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

console.log('=== For Loop vs .map() ===');
// WHAT: This comment compares the manual loop with the built-in map method.
// WHY: Seeing both styles side by side makes it easier to understand what .map() automates.
// for loop:
// const celsius = [];
// for (const element of fahrenheit) {
//   const c = (element - 32) * (5 / 9);
//   celsius.push(c);
// }
//
// .map():
// const celsius = fahrenheit.map((temp) => (temp - 32) * (5 / 9));
const celsius = fahrenheit.map((temp) => Number((((temp - 32) * 5) / 9).toFixed(2)));
console.log(celsius);

console.log('=== Double Numbers with .map() ===');
// WHAT: This maps each number to its doubled value.
// WHY: It shows how .map() replaces the empty-array-plus-push pattern.
const numbers = [3, 6, 9, 12];
const doubled = numbers.map((number) => number * 2);
console.log(doubled);

console.log('=== Format Strings with .map() ===');
// WHAT: This adds a label to each string.
// WHY: .map() is also useful for transforming text, not just numbers.
const fruits = ['apple', 'banana', 'mango'];
const labeledFruits = fruits.map((fruit) => `Fruit: ${fruit.toUpperCase()}`);
console.log(labeledFruits);

console.log('=== Measure String Lengths ===');
// WHAT: This turns each word into its character count.
// WHY: It demonstrates that one input type can become a completely different output type.
const topics = ['loop', 'map', 'filter', 'reduce'];
const lengths = topics.map((topic) => topic.length);
console.log(lengths);
