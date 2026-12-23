import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

export const readSql = (name) => readFileSync(new URL(`../sql/${name}`, import.meta.url), 'utf8');

// Open a database. ':memory:' gives a temporary one, used by the tests.
export function openDb(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON');
  return db;
}

// Create the tables and add the sample data.
export function createLibrary(path) {
  const db = openDb(path);
  db.exec(readSql('schema.sql'));
  db.exec(readSql('seed.sql'));
  return db;
}
