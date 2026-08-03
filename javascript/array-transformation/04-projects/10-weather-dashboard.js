// PROJECT 10 — Weather Dashboard
// LEVEL: Advanced

const forecastF = [72, 68, 70, 74, 77, 75, 79];
const toCelsius = (tempF) => Number((((tempF - 32) * 5) / 9).toFixed(2));

console.log('=== Daily Forecast Report ===');
// WHAT: This maps each forecast day into a display-friendly weather card.
// WHY: Real dashboards transform raw arrays into labeled, formatted report data.
const forecastReport = forecastF.map((tempF, index) => {
  const tempC = toCelsius(tempF);
  const feelsLikeF = tempF + (tempF >= 76 ? 2 : -1);

  return {
    day: `Day ${index + 1}`,
    tempF: `${tempF}°F`,
    tempC: `${tempC}°C`,
    feelsLike: `${feelsLikeF}°F`,
    label: tempF >= 76 ? 'Hot' : tempF <= 69 ? 'Cold' : 'Warm',
  };
});
console.table(forecastReport);

console.log('=== Hot Day Count and Average ===');
// WHAT: This filters hot days and reduces all temperatures into an average.
// WHY: Dashboards usually show both detailed rows and quick summary metrics.
const hotDays = forecastReport.filter((day) => day.label === 'Hot');
const averageF = forecastF.reduce((sum, temp) => sum + temp, 0) / forecastF.length;
console.log({
  hotDays: hotDays.length,
  averageF: Number(averageF.toFixed(2)),
});
