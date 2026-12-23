import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

test('formatMoney', () => {
  assert.equal(app.formatMoney(85), '85.00 EGP');
  assert.equal(app.formatMoney(5.5, 'USD'), '5.50 USD');
});
test('makeLimitChecker', () => {
  const over100 = app.makeLimitChecker(100);
  const over10 = app.makeLimitChecker(10);
  assert.deepEqual([over100(150), over100(100), over10(50)], [true, false, true]);
});
