import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

const list = [
  { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-01' },
  { title: 'Book', amount: 300, category: 'study', date: '2026-12-03' },
  { title: 'Coffee', amount: 35, category: 'food', date: '2026-11-30' },
];

test('createExpense', () => {
  assert.deepEqual(app.createExpense(list[0]), list[0]);
  assert.equal(app.createExpense({ title: 'Pen', amount: 5, date: '2026-12-01' }).category, 'other');
});
test('totalsByCategory', () => {
  assert.deepEqual({ ...app.totalsByCategory(list) }, { food: 120, study: 300 });
});
