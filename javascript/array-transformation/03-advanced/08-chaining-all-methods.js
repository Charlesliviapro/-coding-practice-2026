// PROJECT 8 — Chaining All Methods
// LEVEL: Advanced

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const toCelsius = (tempF) => Number((((tempF - 32) * 5) / 9).toFixed(2));

console.log('=== Hot Day Analysis ===');
// WHAT: This filters hot days, converts them to Celsius, and reduces them into an average.
// WHY: It demonstrates how multiple array methods can solve one realistic task end to end.
const hotDayRows = fahrenheit
  .filter((tempF) => tempF >= 74)
  .map((tempF, index) => ({
    day: `Day ${index + 1}`,
    tempF,
    tempC: toCelsius(tempF),
  }));
console.table(hotDayRows);

const hotDayAverageCelsius = hotDayRows.reduce((sum, day) => sum + day.tempC, 0) / hotDayRows.length;
console.log('Average hot-day temperature (°C):', Number(hotDayAverageCelsius.toFixed(2)));
