-- Every member with their number of loans, including members with zero.
SELECT members.name, COUNT(loans.id) AS loans
FROM members
LEFT JOIN loans ON loans.member_id = members.id
GROUP BY members.id
ORDER BY loans DESC, members.name;
