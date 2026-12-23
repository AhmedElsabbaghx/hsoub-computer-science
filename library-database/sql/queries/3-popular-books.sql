-- Books borrowed more than once.
SELECT book_id, COUNT(*) AS loans
FROM loans
GROUP BY book_id
HAVING COUNT(*) > 1
ORDER BY loans DESC;
