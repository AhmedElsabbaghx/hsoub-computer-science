import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

const list = [
  { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-01' },
  { title: 'Book', amount: 300, category: 'study', date: '2026-12-03' },
  { title: 'Coffee', amount: 35, category: 'food', date: '2026-11-30' },
];

test('addExpense returns a new array', () => {
  const old = [list[0]];
  const next = app.addExpense(old, list[1]);
  assert.deepEqual(next, [list[0], list[1]]);
  assert.equal(old.length, 1);
});
test('filterByCategory', () => {
  assert.deepEqual(app.filterByCategory(list, 'food'), [list[0], list[2]]);
});
test('sortByAmount keeps the original order untouched', () => {
  const copy = [...list];
  assert.deepEqual(app.sortByAmount(copy).map((e) => e.amount), [300, 85, 35]);
  assert.deepEqual(copy, list);
});
