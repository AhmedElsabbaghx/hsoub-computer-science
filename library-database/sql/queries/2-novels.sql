-- Titles of all novels, in alphabetical order.
SELECT title
FROM books
WHERE genre = 'novel'
ORDER BY title;
