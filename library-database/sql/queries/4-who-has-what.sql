-- Who has which book right now.
SELECT members.name, books.title
FROM loans
JOIN members ON members.id = loans.member_id
JOIN books ON books.id = loans.book_id
WHERE loans.returned_on IS NULL
ORDER BY members.name, books.title;
