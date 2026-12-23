import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addReview } from '../src/reviews.js';

// Stands in for a MongoDB collection and keeps what was inserted.
function fakeCollection() {
  const saved = [];
  return { saved, insertOne: async (document) => ({ insertedId: saved.push(document) }) };
}

test('addReview saves a valid review, with or without text', async () => {
  const reviews = fakeCollection();
  await addReview(reviews, { bookId: 1, member: 'Mona', stars: 5, text: 'Good' });
  await addReview(reviews, { bookId: 1, member: 'Omar', stars: 1 });
  assert.equal(reviews.saved.length, 2);
});
test('addReview refuses bad reviews', async () => {
  const reviews = fakeCollection();
  const good = { bookId: 1, member: 'Mona', stars: 5 };
  for (const bad of [{ stars: 0 }, { stars: 6 }, { stars: 4.5 }, { member: ' ' }, { bookId: undefined }]) {
    await assert.rejects(addReview(reviews, { ...good, ...bad }));
  }
  assert.equal(reviews.saved.length, 0);
});
