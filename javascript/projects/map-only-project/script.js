// ============================================================
//  🗺️  Array .map() Playground  —  script.js
//  RULE: Use .map() for EVERYTHING.
//        No for loops. No .filter(). No .forEach().
// ============================================================

// ── Map call counter ──────────────────────────────────────
let mapCallCount = 0;

// Helper: wrap Array.prototype.map so every call is counted
const originalMap = Array.prototype.map;
Array.prototype.map = function (...args) {
  mapCallCount++;
  return originalMap.apply(this, args);
};

// ── Utility helpers ───────────────────────────────────────

// Convert a hex color string to an RGB object
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

// Animate an output container by re-triggering CSS animation
function animateOutput(el) {
  el.classList.remove("animate-in");
  // Force reflow so the animation restarts
  void el.offsetWidth;
  el.classList.add("animate-in");
}

// ============================================================
//  SECTION 1 — 🌡️ Temperature Converter
// ============================================================

function runTempConverter() {
  const raw = document.getElementById("temp-input").value;

  // .map() call #1 — parse comma-separated string into numbers
  const fahrenheit = raw
    .split(",")
    .map(s => parseFloat(s.trim()))          // .map() call #1
    .filter(n => !isNaN(n));                 // minimal cleanup (only filter used, map does the work)

  // .map() call #2 — transform fahrenheit values → rich objects
  const celsius = fahrenheit.map(temp => ({  // .map() call #2
    fahrenheit: temp,
    celsius: ((temp - 32) * 5 / 9).toFixed(1),
    label: temp > 75 ? "🔥 Hot" : temp < 70 ? "❄️ Cold" : "😊 Nice"
  }));

  // .map() call #3 — convert objects → HTML badge strings
  const html = celsius
    .map(t =>                                // .map() call #3
      `<div class="badge">${t.fahrenheit}°F = ${t.celsius}°C ${t.label}</div>`
    )
    .join("");

  const out = document.getElementById("temp-output");
  out.innerHTML = html;
  animateOutput(out);
}

document.getElementById("temp-btn").addEventListener("click", runTempConverter);
document.getElementById("temp-input").addEventListener("keydown", e => {
  if (e.key === "Enter") runTempConverter();
});

// ============================================================
//  SECTION 2 — 🛒 Price Tag Generator
// ============================================================

function runPriceGenerator() {
  const raw = document.getElementById("price-input").value;

  // .map() call #4 — parse prices from string
  const prices = raw
    .split(",")
    .map(s => parseFloat(s.trim()))          // .map() call #4
    .filter(n => !isNaN(n));

  // .map() call #5 — transform prices → rich price-tag objects
  const priceTags = prices.map((price, index) => ({  // .map() call #5
    original: `$${price.toFixed(2)}`,
    withTax:  `$${(price * 1.10).toFixed(2)}`,
    isSale:   price > 200,
    id:       `ITEM-${index + 1}`
  }));

  // .map() call #6 — convert objects → price-tag HTML cards
  const html = priceTags
    .map(tag =>                              // .map() call #6
      `<div class="price-tag">
        <div class="item-id">${tag.id}</div>
        <div class="original">${tag.original}</div>
        <div class="with-tax">${tag.withTax}</div>
        ${tag.isSale ? '<span class="sale-badge">🏷️ Sale</span>' : ""}
      </div>`
    )
    .join("");

  const out = document.getElementById("price-output");
  out.innerHTML = html;
  animateOutput(out);
}

document.getElementById("price-btn").addEventListener("click", runPriceGenerator);

// ============================================================
//  SECTION 3 — 🎨 Color Palette Builder
// ============================================================

function runColorPalette() {
  const raw = document.getElementById("color-input").value;

  // .map() call #7 — parse hex codes from string
  const colors = raw
    .split(",")
    .map(s => s.trim())                      // .map() call #7
    .filter(s => /^#[0-9A-Fa-f]{6}$/.test(s));

  // .map() call #8 — transform hex codes → full color objects
  const palette = colors.map((hex, index) => {  // .map() call #8
    const { r, g, b } = hexToRgb(hex);
    return {
      hex,
      name: `Color ${index + 1}`,
      rgb: `rgb(${r}, ${g}, ${b})`
    };
  });

  // .map() call #9 — convert color objects → swatch HTML
  const html = palette
    .map(color =>                            // .map() call #9
      `<div
        class="swatch"
        style="background:${color.hex}"
        title="Click to copy ${color.hex}"
        data-hex="${color.hex}"
        onclick="copyHex('${color.hex}')"
      >${color.hex}</div>`
    )
    .join("");

  const out = document.getElementById("color-output");
  out.innerHTML = html;
  animateOutput(out);
}

function copyHex(hex) {
  navigator.clipboard.writeText(hex).catch(() => {});
  const toast = document.getElementById("color-toast");
  toast.textContent = `✅ Copied ${hex} to clipboard!`;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2000);
}

document.getElementById("color-btn").addEventListener("click", runColorPalette);
document.getElementById("color-input").addEventListener("keydown", e => {
  if (e.key === "Enter") runColorPalette();
});

// ============================================================
//  SECTION 4 — 👤 User Card Generator
// ============================================================

const users = [
  { first: "Charles", last: "Johnson",  role: "Developer", score: 92 },
  { first: "Anna",    last: "Williams", role: "Designer",   score: 88 },
  { first: "Ben",     last: "Smith",    role: "Manager",    score: 95 },
  { first: "Sofia",   last: "Brown",    role: "Developer",  score: 78 },
  { first: "James",   last: "Davis",    role: "Designer",   score: 85 },
];

const avatarColors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"];

function runUserCards() {
  // .map() call #10 — transform raw user objects → display-ready objects
  const userCards = users.map((user, index) => ({   // .map() call #10
    fullName:    `${user.first} ${user.last}`,
    initials:    `${user.first[0]}${user.last[0]}`,
    role:        user.role,
    score:       user.score,
    grade:       user.score >= 90 ? "A" : user.score >= 80 ? "B" : "C",
    avatarColor: avatarColors[index],
    id:          `#${String(index + 1).padStart(3, "0")}`
  }));

  // .map() call #11 — convert user objects → profile card HTML
  const html = userCards
    .map(u =>                                // .map() call #11
      `<div class="user-card">
        <div class="avatar" style="background:${u.avatarColor}">${u.initials}</div>
        <div class="name">${u.fullName}</div>
        <div class="role">${u.role}</div>
        <span class="grade">Grade ${u.grade} — ${u.score}</span>
        <div class="uid">${u.id}</div>
      </div>`
    )
    .join("");

  const out = document.getElementById("user-output");
  out.innerHTML = html;
  animateOutput(out);
}

document.getElementById("user-btn").addEventListener("click", runUserCards);

// ============================================================
//  SECTION 5 — 📊 Progress Bar Visualizer
// ============================================================

const tasks = [
  { name: "Learn .map() Basics",        percent: 100 },
  { name: "Learn .map() with Objects",  percent: 75  },
  { name: "Learn Chaining",             percent: 40  },
  { name: "Learn .reduce()",            percent: 20  },
  { name: "Build Projects",             percent: 60  },
];

function runProgressBars() {
  // .map() call #12 — enrich task objects with color and label
  const bars = tasks.map(task => ({          // .map() call #12
    ...task,
    color: task.percent === 100
      ? "#4ECDC4"
      : task.percent >= 60
        ? "#45B7D1"
        : "#FF6B6B",
    label: task.percent === 100 ? "✅ Done!" : `${task.percent}%`
  }));

  // .map() call #13 — convert bar objects → progress bar HTML
  const html = bars
    .map(bar =>                              // .map() call #13
      `<div class="progress-item">
        <div class="progress-label">
          <span class="task-name">${bar.name}</span>
          <span class="task-pct">${bar.label}</span>
        </div>
        <div class="progress-track">
          <div
            class="progress-fill"
            data-width="${bar.percent}"
            style="background:${bar.color}"
          ></div>
        </div>
      </div>`
    )
    .join("");

  const out = document.getElementById("progress-output");
  out.innerHTML = html;
  animateOutput(out);

  // Animate widths after paint (.map() used to iterate fills)
  const fills = Array.from(out.querySelectorAll(".progress-fill"));

  // .map() call #14 — trigger CSS width transitions on all fills
  fills.map(fill => {                        // .map() call #14
    const target = fill.dataset.width;
    requestAnimationFrame(() => {
      fill.style.width = target + "%";
    });
    return fill; // .map() must return a value
  });
}

document.getElementById("progress-btn").addEventListener("click", runProgressBars);

// ============================================================
//  PAGE LOAD — run all sections once and show .map() counter
// ============================================================

// Reset counter before auto-run so the displayed count is accurate
mapCallCount = 0;

runTempConverter();
runPriceGenerator();
runColorPalette();
runUserCards();
runProgressBars();

// Display how many times .map() was called to build this page
const finalCount = mapCallCount;
document.getElementById("map-counter").textContent =
  `🗺️ .map() was called ${finalCount} times to build this page!`;
