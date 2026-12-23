-- Loans that are not returned yet, oldest first.
SELECT id, borrowed_on
FROM loans
WHERE returned_on IS NULL
ORDER BY borrowed_on;
