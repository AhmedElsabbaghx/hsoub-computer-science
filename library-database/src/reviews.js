// Book reviews in MongoDB. `reviews` is a MongoDB collection.
// A review: { bookId: 1, member: 'Mona', stars: 5, text: '...', tags: ['clear', 'useful'] }
// `text` and `tags` are optional.

export async function addReview(reviews, review) {
  const { bookId, member, stars } = review;
  if (!Number.isInteger(bookId)) throw new Error('bookId is required.');
  if (!member?.trim()) throw new Error('The member name is required.');
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) throw new Error('Stars must be from 1 to 5.');
  const { insertedId } = await reviews.insertOne({ ...review });
  return insertedId;
}

// All reviews of a book, highest stars first.
export async function reviewsOf(reviews, bookId) {
  return reviews.find({ bookId }).sort({ stars: -1 }).toArray();
}

// [{ _id: bookId, average, count }], best first.
export async function averageStars(reviews) {
  return reviews.aggregate(AVERAGE_PIPELINE).toArray();
}

export const AVERAGE_PIPELINE = [
  { $group: { _id: '$bookId', average: { $avg: '$stars' }, count: { $sum: 1 } } },
  { $sort: { average: -1, count: -1 } },
];
