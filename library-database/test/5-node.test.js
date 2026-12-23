import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLibrary } from '../src/db.js';
import { availableCopies, borrowBook, returnBook, searchBooks } from '../src/library.js';

// Errors from unfinished functions do not count.
const realError = (error) => error instanceof Error && !error.message.startsWith('TODO');

test('searchBooks', () => {
  const db = createLibrary();
  assert.deepEqual(searchBooks(db, 'code').map((b) => ({ ...b })), [{ id: 1, title: 'Clean Code' }]);
  assert.deepEqual(searchBooks(db, "' OR '1'='1"), [], 'user text must not become SQL');
});
test('availableCopies', () => {
  const db = createLibrary();
  assert.deepEqual([1, 2, 3].map((id) => availableCopies(db, id)), [1, 0, 3]);
  assert.throws(() => availableCopies(db, 99), realError);
});
test('borrow the last copy, then return it', () => {
  const db = createLibrary();
  const loanId = borrowBook(db, 5, 4, '2026-12-24');
  assert.deepEqual({ ...db.prepare('SELECT book_id, member_id, borrowed_on, returned_on FROM loans WHERE id = ?').get(loanId) },
    { book_id: 5, member_id: 4, borrowed_on: '2026-12-24', returned_on: null });
  assert.throws(() => borrowBook(db, 5, 1, '2026-12-25'), realError);
  returnBook(db, loanId, '2026-12-26');
  assert.equal(availableCopies(db, 5), 1);
  assert.throws(() => returnBook(db, loanId, '2026-12-27'), realError);
  assert.throws(() => returnBook(db, 999, '2026-12-27'), realError);
});
