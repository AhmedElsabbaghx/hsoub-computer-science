import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

const list = [
  { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-01' },
  { title: 'Book', amount: 300, category: 'study', date: '2026-12-03' },
  { title: 'Coffee', amount: 35, category: 'food', date: '2026-11-30' },
];

test('toDateText', () => {
  assert.equal(app.toDateText(new Date(2026, 0, 5)), '2026-01-05');
  assert.equal(app.toDateText(new Date(2026, 11, 24, 0, 30)), '2026-12-24');
});
test('filterByMonth', () => {
  assert.deepEqual(app.filterByMonth(list, '2026-12'), [list[0], list[1]]);
});
