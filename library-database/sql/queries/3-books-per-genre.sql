-- Number of titles and total copies in each genre.
SELECT genre, COUNT(*) AS titles, SUM(copies) AS copies
FROM books
GROUP BY genre
ORDER BY genre;
