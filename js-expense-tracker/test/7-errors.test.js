import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../src/expenses.js';

const good = { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-01' };
// Errors from unfinished functions do not count.
const realError = (error) => error instanceof Error && error.message !== '' && !error.message.startsWith('TODO');

test('a good expense passes', () => {
  assert.deepEqual(app.validateExpense(good), good);
});
for (const bad of [{ title: '   ' }, { amount: 0 }, { amount: -5 }, { amount: NaN }, { amount: Infinity }, { amount: '85' }, { category: 'cars' }]) {
  const [key, value] = Object.entries(bad)[0];
  test(`rejects ${key} = ${typeof value === 'string' ? `'${value}'` : value}`, () => {
    assert.throws(() => app.validateExpense({ ...good, ...bad }), realError);
  });
}
