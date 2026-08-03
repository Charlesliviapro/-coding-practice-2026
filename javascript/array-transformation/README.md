# Array Transformation Learning Path

This folder teaches JavaScript array transformation from beginner to advanced using one core starter idea: converting Fahrenheit values into Celsius values.

Starter code:

```js
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const celsius = [];
for (const element of fahrenheit) {
  let c = (element - 32) * (5/9);
  celsius.push(c);
}
console.log(celsius);
```

## Learning Path

### 01-beginner
1. `01-for-loop-basics.js` — Start with the original `for...of` loop, then practice doubling, squaring, and unit conversion.
2. `02-map-introduction.js` — Rewrite the same idea with `.map()` and compare it with the loop approach.
3. `03-filter-basics.js` — Learn how to keep only matching items with `.filter()`.

### 02-intermediate
4. `04-map-objects.js` — Transform arrays of objects like weather, users, and products.
5. `05-chaining-map-filter.js` — Combine `.filter()` and `.map()` to create cleaner pipelines.
6. `06-reduce-basics.js` — Use `.reduce()` to total, count, and summarize data.

### 03-advanced
7. `07-real-world-api-data.js` — Simulate API data and safely transform incomplete records.
8. `08-chaining-all-methods.js` — Chain `.filter()`, `.map()`, and `.reduce()` together for one complete analysis.
9. `09-custom-map-from-scratch.js` — Build custom `myMap()` and `myFilter()` functions to understand how they work internally.

### 04-projects
10. `10-weather-dashboard.js` — Build a 7-day forecast dashboard with labels, feels-like values, and summary metrics.
11. `11-shopping-cart.js` — Transform cart items into subtotals, discounts, totals, and a receipt.
12. `12-student-grade-tracker.js` — Calculate student averages, letter grades, rankings, and class stats.

## How to Run

Open a terminal in the repository root, change into the lesson folder you want, and run a file with `node filename.js`:

```bash
cd /home/runner/work/-coding-practice-2026/-coding-practice-2026/javascript/array-transformation/01-beginner
node 01-for-loop-basics.js
```

You can do the same for every lesson:

```bash
cd /home/runner/work/-coding-practice-2026/-coding-practice-2026/javascript/array-transformation/01-beginner
node 02-map-introduction.js
node 03-filter-basics.js

cd /home/runner/work/-coding-practice-2026/-coding-practice-2026/javascript/array-transformation/02-intermediate
node 04-map-objects.js
node 05-chaining-map-filter.js
node 06-reduce-basics.js

cd /home/runner/work/-coding-practice-2026/-coding-practice-2026/javascript/array-transformation/03-advanced
node 07-real-world-api-data.js
node 08-chaining-all-methods.js
node 09-custom-map-from-scratch.js

cd /home/runner/work/-coding-practice-2026/-coding-practice-2026/javascript/array-transformation/04-projects
node 10-weather-dashboard.js
node 11-shopping-cart.js
node 12-student-grade-tracker.js
```
