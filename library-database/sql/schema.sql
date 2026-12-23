-- Library tables

CREATE TABLE books (
  id      INTEGER PRIMARY KEY,
  title   TEXT    NOT NULL,
  author  TEXT    NOT NULL,
  genre   TEXT    NOT NULL,
  copies  INTEGER NOT NULL CHECK (copies >= 0)   -- how many the library owns
);

CREATE TABLE members (
  id     INTEGER PRIMARY KEY,
  name   TEXT NOT NULL,
  email  TEXT NOT NULL UNIQUE
);

CREATE TABLE loans (
  id           INTEGER PRIMARY KEY,
  book_id      INTEGER NOT NULL REFERENCES books (id),
  member_id    INTEGER NOT NULL REFERENCES members (id),
  borrowed_on  TEXT    NOT NULL,                 -- 'YYYY-MM-DD'
  returned_on  TEXT,                             -- NULL until the book is back
  CHECK (returned_on IS NULL OR returned_on >= borrowed_on)
);

CREATE INDEX loans_by_book ON loans (book_id);
CREATE INDEX loans_by_member ON loans (member_id);
