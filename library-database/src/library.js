// Library operations. Values are always passed with ? placeholders.

// Books whose title contains the text. Array of { id, title }, ordered by title.
export function searchBooks(db, text) {
  throw new Error('TODO: searchBooks');
}

// Copies that are on the shelf now: copies owned minus loans not returned yet.
// Throws an Error if the book does not exist.
export function availableCopies(db, bookId) {
  throw new Error('TODO: availableCopies');
}

// Adds a loan and returns its id. Throws an Error if no copy is available.
export function borrowBook(db, bookId, memberId, date) {
  throw new Error('TODO: borrowBook');
}

// Sets returned_on. Throws an Error if the loan does not exist or was already returned.
export function returnBook(db, loanId, date) {
  throw new Error('TODO: returnBook');
}
