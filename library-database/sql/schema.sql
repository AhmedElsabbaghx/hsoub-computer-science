-- Library tables

CREATE TABLE books (
  id      INTEGER PRIMARY KEY,
  title   TEXT    NOT NULL,
  author  TEXT    NOT NULL,
  genre   TEXT    NOT NULL,
  copies  INTEGER NOT NULL CHECK (copies >= 0)   -- how many the library owns
);

-- TODO members: id, name (required), email (required, no two members share one)

-- TODO loans: id, book_id and member_id (both required, both point to real rows),
--             borrowed_on (required, text 'YYYY-MM-DD'), returned_on (empty until the book is back)
