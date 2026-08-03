// PROJECT 6 — Reduce Basics
// LEVEL: Intermediate

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

console.log('=== Sum and Count ===');
// WHAT: This uses reduce to total every temperature and count how many items exist.
// WHY: reduce is designed for turning many values into one summary result.
const summary = fahrenheit.reduce(
  (accumulator, temp) => {
    accumulator.sum += temp;
    accumulator.count += 1;
    return accumulator;
  },
  { sum: 0, count: 0 }
);
console.log(summary);

console.log('=== Average Temperature ===');
// WHAT: This calculates the average Fahrenheit temperature.
// WHY: Averages are one of the most common real uses for reduce.
const averageTemperature = Number((summary.sum / summary.count).toFixed(2));
console.log(averageTemperature);

console.log('=== Minimum and Maximum Temperature ===');
// WHAT: This finds the lowest and highest temperatures in one pass.
// WHY: reduce can track multiple summary values at the same time.
const extremes = fahrenheit.reduce(
  (accumulator, temp) => ({
    min: Math.min(accumulator.min, temp),
    max: Math.max(accumulator.max, temp),
  }),
  { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY }
);
console.log(extremes);
