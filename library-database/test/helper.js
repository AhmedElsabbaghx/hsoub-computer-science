import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLibrary, readSql } from '../src/db.js';

// Run sql/queries/<name>.sql on the sample data and compare the rows.
export function checkQuery(name, expected, { anyOrder = false } = {}) {
  test(name, () => {
    const sql = readSql(`queries/${name}.sql`);
    assert.ok(sql.replace(/--.*/g, '').trim(), `sql/queries/${name}.sql is still empty`);
    const rows = createLibrary().prepare(sql).all().map((row) => ({ ...row }));
    const key = (row) => JSON.stringify(row);
    const order = (list) => (anyOrder ? [...list].sort((a, b) => key(a).localeCompare(key(b))) : list);
    assert.deepEqual(order(rows), order(expected));
  });
}
