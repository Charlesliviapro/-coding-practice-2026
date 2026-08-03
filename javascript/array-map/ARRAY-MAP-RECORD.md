# 📚 Array `.map()` — Complete Learning Record
> All `.map()` exercises and lessons recorded here as you learn!

---

## 📖 What is `.map()`?

```
.map() = Transform every item in an array into something new
         and store the results in a NEW array.

Original array → [🫓, 🫓, 🫓] → .map(transform) → [🍪, 🍪, 🍪]
```

**Syntax:**
```javascript
const newArray = originalArray.map(element => expression);
```

**Golden Rules:**
- ✅ Always returns a NEW array
- ✅ Never modifies the original array
- ✅ New array is ALWAYS the same length
- ✅ You MUST return something from the callback

---

## 🗂️ RECORD INDEX

| # | Exercise | Level | Date | File |
|---|----------|-------|------|------|
| 1 | Fahrenheit → Celsius (for loop) | 🟢 Beginner | 2026-08-03 | [01-for-loop](#1--for-loop-fahrenheit--celsius) |
| 2 | `.map()` Introduction | 🟢 Beginner | 2026-08-03 | [02-map-intro](#2--map-introduction) |
| 3 | `.map()` with `function()` syntax | 🟢 Beginner | 2026-08-03 | [03-function-syntax](#3--map-with-function-syntax) |
| 4 | `.map()` with `element` parameter | 🟢 Beginner | 2026-08-03 | [04-element-param](#4--map-with-element-parameter) |
| 5 | Even or Odd checker | 🟢 Beginner | 2026-08-03 | [05-even-odd](#5--even-or-odd-checker) |

---

## ✅ EXERCISES

---

### 1 — For Loop: Fahrenheit → Celsius
> **Source:** Mimo Lesson | **Level:** 🟢 Beginner | **Date:** 2026-08-03

**Concept:** The OLD way — manually loop, convert, push into new array.

```javascript
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const celsius = [];

for (const element of fahrenheit) {
  let c = (element - 32) * (5/9);
  celsius.push(c);
}

console.log(celsius);
// [22.22, 20, 21.11, 23.33, 25, 23.88, 26.11]
```

**What I learned:**
- `for...of` loops through each item
- Must manually create empty array `[]`
- Must manually `push()` each result
- Works but NOT the JavaScript pro way

---

### 2 — `.map()` Introduction
> **Source:** Mimo Lesson | **Level:** 🟢 Beginner | **Date:** 2026-08-03

**Concept:** `.map()` is called on an array to modify each value.

```javascript
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const celsius = fahrenheit.map();
```

**What I learned:**
- `.map()` is called directly on the array
- No need to create an empty array manually
- The callback function goes inside the `()`

---

### 3 — `.map()` with `function()` Syntax
> **Source:** Mimo Lesson | **Level:** 🟢 Beginner | **Date:** 2026-08-03

**Concept:** Pass an anonymous function as a parameter to `.map()`.

```javascript
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

const celsius = fahrenheit.map(
  function() {}
);

console.log(celsius);
```

**What I learned:**
- `function() {}` is an **anonymous function** (no name)
- It is passed as an **argument** to `.map()`
- The `{}` is where the transformation logic goes
- Without parameters or return, gives `undefined` for each item

---

### 4 — `.map()` with `element` Parameter
> **Source:** Mimo Lesson | **Level:** 🟢 Beginner | **Date:** 2026-08-03

**Concept:** Add a parameter to the callback to access each array value.

```javascript
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];

const celsius = fahrenheit.map(function(element) {
  return (element - 32) * (5/9);
});

console.log(celsius);
// [22.22, 20, 21.11, 23.33, 25, 23.88, 26.11]
```

**What I learned:**
- `element` receives each array value one at a time
- `return` sends the transformed value to the new array
- The parameter name can be ANYTHING (`temp`, `val`, `n`, etc.)
- This is the COMPLETE `.map()` pattern!

---

### 5 — Even or Odd Checker
> **Source:** Mimo Lesson | **Level:** 🟢 Beginner | **Date:** 2026-08-03

**Concept:** Use `.map()` to return `true`/`false` for each value.

```javascript
const values = [56, 27, 19, 20, 38];

const evenOrOdd = values.map(function(element) {
  return (element % 2) == 0;
});

console.log(evenOrOdd);
// [true, false, false, true, true]
// 56=even✅ 27=odd❌ 19=odd❌ 20=even✅ 38=even✅
```

**What I learned:**
- `.map()` can return ANY type — numbers, strings, booleans
- `% 2 == 0` checks if a number is even
- The result array has the SAME length as the original

---

## 🔜 COMING NEXT

| Topic | Description |
|-------|-------------|
| Arrow functions | `array.map(x => x * 2)` shorter syntax |
| `.map()` with objects | Transform arrays of objects |
| Chaining | `.filter()` + `.map()` together |
| `.reduce()` | Combine all values into one |

---

## 📊 Progress Tracker

```
🟢 Beginner    ████████░░  5/6 lessons
🟡 Intermediate ░░░░░░░░░░  0/3 lessons  
🔴 Advanced     ░░░░░░░░░░  0/3 lessons
🏆 Projects     ░░░░░░░░░░  0/3 lessons
```

---

*Last updated: 2026-08-03 | Tracking Mimo JavaScript lessons*
