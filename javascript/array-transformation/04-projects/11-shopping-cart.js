// PROJECT 11 — Shopping Cart
// LEVEL: Advanced

const cartItems = [
  { name: 'Notebook', price: 4.5, qty: 3 },
  { name: 'Backpack', price: 32, qty: 1 },
  { name: 'Pen Pack', price: 2.25, qty: 4 },
];
const discountCode = 'SAVE10';

console.log('=== Cart Line Items ===');
// WHAT: This maps each cart item into a receipt row with a subtotal.
// WHY: Receipts are usually created from raw cart data plus calculated fields.
const receiptLines = cartItems.map((item) => ({
  ...item,
  subtotal: Number((item.price * item.qty).toFixed(2)),
}));
console.table(receiptLines);

console.log('=== Discounted Totals ===');
// WHAT: This reduces the subtotals into a cart total and applies a discount code.
// WHY: reduce is the standard way to collapse many line items into one final amount.
const subtotal = receiptLines.reduce((sum, item) => sum + item.subtotal, 0);
const validCodes = { SAVE10: 0.1, SAVE20: 0.2 };
const discountRate = validCodes[discountCode] ?? 0;
const discountAmount = Number((subtotal * discountRate).toFixed(2));
const total = Number((subtotal - discountAmount).toFixed(2));
console.log({
  discountCode,
  subtotal: `$${subtotal.toFixed(2)}`,
  discountAmount: `$${discountAmount.toFixed(2)}`,
  total: `$${total.toFixed(2)}`,
});

console.log('=== Purchased Items Only ===');
// WHAT: This filters out any zero-quantity items before checkout.
// WHY: Filtering can protect reports from empty or removed cart rows.
const purchasedItems = receiptLines.filter((item) => item.qty > 0).map((item) => item.name);
console.log(purchasedItems);
