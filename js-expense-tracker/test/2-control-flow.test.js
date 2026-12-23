import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

test('sizeOf, including the edges', () => {
  assert.deepEqual([49, 50, 500, 501].map((n) => app.sizeOf(n)), ['small', 'medium', 'medium', 'large']);
});
test('sumAmounts', () => {
  assert.equal(app.sumAmounts([10, 20, 5]), 35);
  assert.equal(app.sumAmounts([]), 0);
});
