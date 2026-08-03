// PROJECT 1 — For Loop Basics
// LEVEL: Beginner

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

console.log('=== Fahrenheit to Celsius ===');
// WHAT: This uses the original starter loop to convert each Fahrenheit value.
// WHY: It teaches the manual transformation process before using array helpers.
const celsius = [];
for (const element of fahrenheit) {
  const c = (element - 32) * (5 / 9);
  celsius.push(Number(c.toFixed(2)));
}
console.log(celsius);

console.log('=== Double Numbers ===');
// WHAT: This loop doubles every number in an array.
// WHY: It shows that the same pattern works for any repeated transformation.
const numbers = [2, 4, 6, 8];
const doubled = [];
for (const element of numbers) {
  doubled.push(element * 2);
}
console.log(doubled);

console.log('=== Square Numbers ===');
// WHAT: This loop squares every number.
// WHY: It reinforces that each loop step can create a brand-new value.
const squared = [];
for (const element of numbers) {
  squared.push(element ** 2);
}
console.log(squared);

console.log('=== Kilometers to Miles ===');
// WHAT: This loop converts kilometers into miles.
// WHY: It connects array transformation to a real-world unit conversion example.
const kilometers = [1, 5, 10, 21.1];
const miles = [];
for (const element of kilometers) {
  miles.push(Number((element * 0.621371).toFixed(2)));
}
console.log(miles);
