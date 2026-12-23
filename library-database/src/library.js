// Library operations. Values are always passed with ? placeholders.

// Array of { id, title }, ordered by title.
export function searchBooks(db, text) {
  return db
    .prepare('SELECT id, title FROM books WHERE instr(lower(title), lower(?)) > 0 ORDER BY title')
    .all(text);
}

// Copies that are on the shelf now: copies owned minus loans not returned yet.
export function availableCopies(db, bookId) {
  const row = db.prepare(`
    SELECT books.copies - COUNT(loans.id) AS available
    FROM books
    LEFT JOIN loans ON loans.book_id = books.id AND loans.returned_on IS NULL
    WHERE books.id = ?
    GROUP BY books.id
  `).get(bookId);
  if (!row) throw new Error(`Book ${bookId} does not exist.`);
  return row.available;
}

// Adds a loan and returns its id. The check and the insert run in one transaction,
// so the last copy cannot be lent twice.
export function borrowBook(db, bookId, memberId, date) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (availableCopies(db, bookId) < 1) throw new Error(`Book ${bookId} has no available copies.`);
    const { lastInsertRowid } = db
      .prepare('INSERT INTO loans (book_id, member_id, borrowed_on) VALUES (?, ?, ?)')
      .run(bookId, memberId, date);
    db.exec('COMMIT');
    return lastInsertRowid;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function returnBook(db, loanId, date) {
  const { changes } = db
    .prepare('UPDATE loans SET returned_on = ? WHERE id = ? AND returned_on IS NULL')
    .run(date, loanId);
  if (changes === 0) throw new Error(`Loan ${loanId} does not exist or was already returned.`);
}
