import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

test('remaining', () => {
  assert.equal(app.remaining(1000, 250), 750);
  assert.equal(app.remaining(100, 150), -50);
});
test('spentPercent', () => {
  assert.equal(app.spentPercent(1000, 255), 26);
  assert.equal(app.spentPercent(200, 50), 25);
});
