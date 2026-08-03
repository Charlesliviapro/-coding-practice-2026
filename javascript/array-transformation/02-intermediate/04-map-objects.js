// PROJECT 4 — Map Objects
// LEVEL: Intermediate

const toCelsius = (tempF) => Number((((tempF - 32) * 5) / 9).toFixed(2));

console.log('=== Weather Objects ===');
// WHAT: This adds a tempC field to each weather object.
// WHY: Object mapping is common when preparing API data for display.
const weather = [
  { city: 'Lagos', tempF: 82 },
  { city: 'London', tempF: 64 },
  { city: 'Toronto', tempF: 59 },
];
const weatherWithCelsius = weather.map((item) => ({
  ...item,
  tempC: toCelsius(item.tempF),
}));
console.log(weatherWithCelsius);

console.log('=== User Objects ===');
// WHAT: This adds fullName and initials to each user.
// WHY: It shows how transformed data can be easier for the UI to render.
const users = [
  { firstName: 'Charles', lastName: 'Livia' },
  { firstName: 'Ada', lastName: 'Lovelace' },
  { firstName: 'Grace', lastName: 'Hopper' },
];
const usersWithProfileFields = users.map((user) => ({
  ...user,
  fullName: `${user.firstName} ${user.lastName}`,
  initials: `${user.firstName[0]}${user.lastName[0]}`,
}));
console.log(usersWithProfileFields);

console.log('=== Product Objects ===');
// WHAT: This applies a discount and adds a formatted price string.
// WHY: E-commerce apps often transform raw product values before display.
const products = [
  { name: 'Keyboard', price: 45.99 },
  { name: 'Mouse', price: 19.5 },
  { name: 'Monitor', price: 189.99 },
];
const discountedProducts = products.map((product) => {
  const discountedPrice = product.price * 0.9;
  return {
    ...product,
    discountedPrice: Number(discountedPrice.toFixed(2)),
    formattedPrice: `$${discountedPrice.toFixed(2)}`,
  };
});
console.log(discountedProducts);
