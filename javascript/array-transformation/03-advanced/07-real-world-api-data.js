// PROJECT 7 — Real-World API Data
// LEVEL: Advanced

const toCelsius = (tempF) => Number((((tempF - 32) * 5) / 9).toFixed(2));

console.log('=== Simulated API Response ===');
// WHAT: This array simulates data that a weather API could return.
// WHY: Learning with object arrays prepares you for real backend responses.
const apiResponse = [
  { city: 'Lagos', tempF: 82, humidity: 78 },
  { city: 'Nairobi', tempF: 75, humidity: 62 },
  { city: 'Reykjavik', tempF: 48, humidity: 81 },
  { city: 'Tokyo', tempF: 88, humidity: 70 },
  { city: 'Berlin', tempF: null, humidity: 59 },
  { city: '', tempF: 66, humidity: 65 },
  { city: 'Cape Town', humidity: 54 },
];
console.log(apiResponse);

console.log('=== Safe Transformation for App Display ===');
// WHAT: This formats the API data and safely handles missing city names or temperatures.
// WHY: Real app data is often incomplete, so defensive checks prevent runtime errors.
const formattedWeather = apiResponse.map((item, index) => {
  const city = item.city ? item.city : `Unknown City ${index + 1}`;
  const hasValidTemp = typeof item.tempF === 'number';

  return {
    city,
    humidity: item.humidity ?? 'N/A',
    tempF: hasValidTemp ? item.tempF : 'Missing',
    tempC: hasValidTemp ? toCelsius(item.tempF) : 'Missing',
    status: hasValidTemp ? 'ready' : 'incomplete',
  };
});
console.table(formattedWeather);

console.log('=== Incomplete Records ===');
// WHAT: This filters the records that still need cleanup.
// WHY: Separating invalid data is a common follow-up step after transformation.
const incompleteRecords = formattedWeather.filter((item) => item.status === 'incomplete');
console.log(incompleteRecords);
