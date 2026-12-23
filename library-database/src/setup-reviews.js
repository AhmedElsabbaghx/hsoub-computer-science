// Replace the reviews in MongoDB with sample ones and print the averages.
import { MongoClient } from 'mongodb';
import { addReview, averageStars } from './reviews.js';

const SAMPLE = [
  { bookId: 1, member: 'Mona', stars: 5, text: 'Changed how I name things.', tags: ['clear'] },
  { bookId: 1, member: 'Omar', stars: 4 },
  { bookId: 2, member: 'Mona', stars: 4, tags: ['exercises', 'deep'] },
  { bookId: 3, member: 'Mona', stars: 3, text: 'Short and simple.' },
  { bookId: 4, member: 'Salma', stars: 5, text: 'The family feels real.' },
];

const client = new MongoClient(process.env.MONGODB_URL ?? 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 2000 });
try {
  const reviews = client.db('library').collection('reviews');
  await reviews.deleteMany({});
  for (const review of SAMPLE) await addReview(reviews, review);
  await reviews.createIndex({ bookId: 1 });
  console.table(await averageStars(reviews));
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
} finally {
  await client.close();
}
