// PROJECT 3 — Filter Basics
// LEVEL: Beginner

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

console.log('=== Temperatures Above 73°F ===');
// WHAT: This keeps only temperatures greater than 73°F.
// WHY: .filter() is used when you want to keep some items and remove others.
const warmDays = fahrenheit.filter((temp) => temp > 73);
console.log(warmDays);

console.log('=== Even Numbers ===');
// WHAT: This keeps only even numbers from the list.
// WHY: It teaches filtering with a simple true-or-false math rule.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log(evenNumbers);

console.log('=== Odd Numbers ===');
// WHAT: This keeps only odd numbers from the same list.
// WHY: Comparing even and odd filters helps learners see how one condition changes the result.
const oddNumbers = numbers.filter((number) => number % 2 !== 0);
console.log(oddNumbers);

console.log('=== Strings Longer Than 4 Characters ===');
// WHAT: This keeps only words longer than 4 characters.
// WHY: Filtering string length is a common beginner-friendly data cleanup pattern.
const words = ['sun', 'cloud', 'wind', 'storm', 'rain'];
const longWords = words.filter((word) => word.length > 4);
console.log(longWords);
