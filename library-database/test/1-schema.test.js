import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLibrary } from '../src/db.js';

test('the sample data fits the tables', () => {
  const db = createLibrary();
  assert.equal(db.prepare('SELECT count(*) AS n FROM loans').get().n, 6);
});
test('the rules are enforced', () => {
  const db = createLibrary();
  const refused = (sql, rule) => assert.throws(() => db.exec(sql), /constraint failed/, rule);
  refused("INSERT INTO members (name, email) VALUES ('Copy', 'mona@example.com')", 'email must be unique');
  refused("INSERT INTO members (email) VALUES ('x@example.com')", 'name is required');
  refused("INSERT INTO members (name) VALUES ('X')", 'email is required');
  refused("INSERT INTO loans (book_id, member_id, borrowed_on) VALUES (99, 1, '2026-12-01')", 'book must exist');
  refused("INSERT INTO loans (book_id, member_id, borrowed_on) VALUES (1, 99, '2026-12-01')", 'member must exist');
  refused("INSERT INTO loans (book_id, borrowed_on) VALUES (1, '2026-12-01')", 'member is required');
  refused("INSERT INTO loans (member_id, borrowed_on) VALUES (1, '2026-12-01')", 'book is required');
  refused('INSERT INTO loans (book_id, member_id) VALUES (1, 1)', 'borrowed_on is required');
});
