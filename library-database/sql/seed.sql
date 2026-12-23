INSERT INTO books (id, title, author, genre, copies) VALUES
  (1, 'Clean Code', 'Robert Martin', 'programming', 2),
  (2, 'Eloquent JavaScript', 'Marijn Haverbeke', 'programming', 1),
  (3, 'The Alchemist', 'Paulo Coelho', 'novel', 3),
  (4, 'Palace Walk', 'Naguib Mahfouz', 'novel', 1),
  (5, 'A Brief History of Time', 'Stephen Hawking', 'science', 1);

INSERT INTO members (id, name, email) VALUES
  (1, 'Mona', 'mona@example.com'),
  (2, 'Omar', 'omar@example.com'),
  (3, 'Salma', 'salma@example.com'),
  (4, 'Youssef', 'youssef@example.com');

INSERT INTO loans (id, book_id, member_id, borrowed_on, returned_on) VALUES
  (1, 1, 1, '2026-10-02', '2026-10-15'),
  (2, 1, 2, '2026-10-20', '2026-11-01'),
  (3, 3, 1, '2026-11-05', '2026-11-12'),
  (4, 4, 3, '2026-11-10', NULL),
  (5, 2, 1, '2026-11-20', NULL),
  (6, 1, 3, '2026-12-01', NULL);
