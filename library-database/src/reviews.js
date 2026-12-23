// Book reviews in MongoDB. `reviews` is a MongoDB collection.
// A review: { bookId: 1, member: 'Mona', stars: 5, text: '...', tags: ['clear', 'useful'] }
// `text` and `tags` are optional.

export async function addReview(reviews, review) {
  throw new Error('TODO: addReview');
}

// All reviews of a book, highest stars first, as an array.
export async function reviewsOf(reviews, bookId) {
  throw new Error('TODO: reviewsOf');
}

// Average stars per book with aggregate(): [{ _id: bookId, average, count }], best first.
export async function averageStars(reviews) {
  throw new Error('TODO: averageStars');
}
