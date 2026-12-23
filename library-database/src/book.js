// Everything about one book: SQL data, and reviews when MongoDB is running.
// Usage: npm run book -- 1
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { MongoClient } from 'mongodb';
import { openDb } from './db.js';
import { availableCopies } from './library.js';
import { reviewsOf } from './reviews.js';

const DB_FILE = fileURLToPath(new URL('../data/library.db', import.meta.url));
const MONGODB_URL = process.env.MONGODB_URL ?? 'mongodb://127.0.0.1:27017';

async function printReviews(bookId) {
  const client = new MongoClient(MONGODB_URL, { serverSelectionTimeoutMS: 2000 });
  try {
    const reviews = await reviewsOf(client.db('library').collection('reviews'), bookId);
    if (!reviews.length) console.log('No reviews yet.');
    for (const { member, stars, text = '' } of reviews) console.log(`${stars}/5  ${member}  ${text}`);
  } catch (error) {
    console.log(`Reviews are not available: ${error.message}`);
  } finally {
    await client.close();
  }
}

try {
  if (!existsSync(DB_FILE)) throw new Error('No database yet. Run: npm run setup');
  const id = Number(process.argv[2]);
  const db = openDb(DB_FILE);
  const book = db.prepare('SELECT title, author, genre, copies FROM books WHERE id = ?').get(id);
  if (!book) throw new Error('Book not found. Usage: npm run book -- 1');

  console.log(`${book.title}, by ${book.author} (${book.genre})`);
  console.log(`${availableCopies(db, id)} of ${book.copies} copies available`);
  await printReviews(id);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
