// PROJECT 9 — Custom Map From Scratch
// LEVEL: Advanced

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

function myMap(array, callback) {
  const result = [];

  for (let index = 0; index < array.length; index += 1) {
    result.push(callback(array[index], index, array));
  }

  return result;
}

function myFilter(array, callback) {
  const result = [];

  for (let index = 0; index < array.length; index += 1) {
    if (callback(array[index], index, array)) {
      result.push(array[index]);
    }
  }

  return result;
}

console.log('=== Custom myMap() ===');
// WHAT: This custom function rebuilds the core idea behind Array.prototype.map().
// WHY: Recreating it from scratch makes the built-in method easier to understand deeply.
const customCelsius = myMap(fahrenheit, (temp) => Number((((temp - 32) * 5) / 9).toFixed(2)));
console.log(customCelsius);

console.log('=== Custom myFilter() ===');
// WHAT: This custom function keeps only temperatures above 73°F.
// WHY: It shows that filter is also just a loop plus a condition under the hood.
const customWarmDays = myFilter(fahrenheit, (temp) => temp > 73);
console.log(customWarmDays);

console.log('=== Built-in Comparison ===');
// WHAT: This compares custom helpers with the built-in methods.
// WHY: Matching outputs confirms that the custom logic behaves as expected.
console.log({
  builtInMap: fahrenheit.map((temp) => Number((((temp - 32) * 5) / 9).toFixed(2))),
  builtInFilter: fahrenheit.filter((temp) => temp > 73),
});
