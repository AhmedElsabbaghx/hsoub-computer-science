import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadExpenses, saveExpenses } from '../src/storage.js';

const folder = await mkdtemp(join(tmpdir(), 'expenses-'));

test('a missing file means an empty list', async () => {
  assert.deepEqual(await loadExpenses(join(folder, 'none.json')), []);
});
test('save, then load', async () => {
  const path = join(folder, 'a.json');
  const list = [{ title: 'غدا', amount: 85, category: 'food', date: '2026-12-01' }];
  await saveExpenses(path, list);
  assert.deepEqual(await loadExpenses(path), list);
  assert.match(await readFile(path, 'utf8'), /\n  /);
});
test('broken JSON is an error, not an empty list', async () => {
  const path = join(folder, 'broken.json');
  await writeFile(path, '[{');
  await assert.rejects(loadExpenses(path), SyntaxError);
});
