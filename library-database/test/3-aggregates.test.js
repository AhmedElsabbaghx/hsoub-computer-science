import { checkQuery } from './helper.js';

checkQuery('3-books-per-genre', [
  { genre: 'novel', titles: 2, copies: 4 },
  { genre: 'programming', titles: 2, copies: 3 },
  { genre: 'science', titles: 1, copies: 1 },
]);
checkQuery('3-popular-books', [{ book_id: 1, loans: 3 }]);
