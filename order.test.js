const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('./order');

test('2 items at 100 each = 200', () => {
  assert.strictEqual(calculateTotal([{ price: 100, qty: 2 }]), 200);
});

test('empty cart = 0', () => {
  assert.strictEqual(calculateTotal([]), 0);
});
