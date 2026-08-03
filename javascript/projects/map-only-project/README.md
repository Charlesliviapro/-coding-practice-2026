# 🗺️ Array .map() Playground

> **Everything on this page is powered by `.map()`** — no for loops, no `.filter()` (for transformation), no `.forEach()`.

---

## 📖 Description

A fun, interactive dashboard with **5 mini-apps** that all use `Array.map()` exclusively for data transformation and HTML rendering. Built as a capstone learning project to master `.map()` after completing the Mimo fahrenheit→celsius lesson.

---

## 🎯 The 5 Sections

| # | Section | What `.map()` does |
|---|---------|-------------------|
| 1 | 🌡️ **Temperature Converter** | Parses input, converts F→C, adds labels, renders badges |
| 2 | 🛒 **Price Tag Generator** | Adds 10% tax, formats as currency, flags sale items |
| 3 | 🎨 **Color Palette Builder** | Converts hex → rich objects, renders clickable swatches |
| 4 | 👤 **User Card Generator** | Transforms raw user data → styled profile cards with grades |
| 5 | 📊 **Progress Bar Visualizer** | Adds colors/labels, renders animated progress bars |

---

## ⚡ The `.map()` Render Pattern

This pattern is used in every section:

```js
// 1. Start with raw data
const data = [item1, item2, item3];

// 2. Transform with .map()
const enriched = data.map(item => ({
  ...item,
  extra: computedValue
}));

// 3. Convert to HTML strings with .map()
// 4. Join into one string
// 5. Set as innerHTML
element.innerHTML = enriched
  .map(item => `<div class="card">${item.name}</div>`)
  .join('');
```

---

## 🔑 How Every Feature Uses `.map()`

- **Temperature Converter** — `.map()` parses the comma-separated string into numbers, then maps numbers → objects with celsius + labels, then maps objects → badge HTML.
- **Price Tag Generator** — `.map()` parses prices, transforms each price into `{original, withTax, isSale, id}`, then maps those objects into price-tag card HTML.
- **Color Palette Builder** — `.map()` trims hex strings, converts each hex into `{hex, name, rgb}`, then maps those into clickable swatch `<div>` elements.
- **User Card Generator** — `.map()` transforms raw `{first, last, role, score}` objects into display-ready cards with `fullName`, `initials`, `grade`, and `avatarColor`.
- **Progress Bar Visualizer** — `.map()` enriches task objects with `color` and `label`, renders them as progress-bar HTML, then maps the DOM fills to trigger CSS width animations.

---

## 🚀 How to Open

Just open `index.html` in any modern browser:

```bash
# Option 1: double-click index.html in your file explorer

# Option 2: from the terminal
open javascript/projects/map-only-project/index.html       # macOS
start javascript/projects/map-only-project/index.html      # Windows
xdg-open javascript/projects/map-only-project/index.html   # Linux
```

No build step, no dependencies, no server required.

---

## 📚 Concepts Demonstrated

| Concept | Where |
|---------|-------|
| `.map()` basics — returning a new value | All sections |
| `.map()` with objects (spread + new props) | Sections 2, 4, 5 |
| `.map()` chaining | Sections 1, 2, 3 |
| `.map()` → `.join('')` for HTML rendering | All sections |
| Index parameter (`index`) in `.map()` | Sections 2, 3, 4 |
| Template literals inside `.map()` | All sections |
| DOM interaction triggered by `.map()` | Section 5 |

---

## 🔗 Origin Story

This project grew out of the **Mimo fahrenheit→celsius lesson**:

```js
// Mimo lesson — the for-loop way:
const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const celsius = [];
for (const element of fahrenheit) {
  let c = (element - 32) * (5/9);
  celsius.push(c);
}

// ✨ The .map() way (and the foundation of this whole project!):
const celsius = fahrenheit.map(temp => ((temp - 32) * 5/9).toFixed(1));
```

That single line of `.map()` sparked the question: *"What if I built an entire page using only `.map()`?"* — and this playground is the answer.
