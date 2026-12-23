import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const EXPENSES_FILE = join(mkdtempSync(join(tmpdir(), 'expenses-')), 'e.json');
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', env: { ...process.env, EXPENSES_FILE } });

test('add, list and summary work together', () => {
  assert.equal(run('add', 'Lunch', '85', 'food').status, 0);
  assert.equal(run('add', 'Book', '300', 'study').status, 0);
  assert.match(run('list').stdout, /Lunch[\s\S]*Book/);
  assert.doesNotMatch(run('list', 'food').stdout, /Book/);
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const { stdout } = run('summary', month);
  for (const text of ['food', '85.00', 'study', '300.00', '385.00']) assert.ok(stdout.includes(text), `summary should show ${text}`);
});
test('a bad amount is refused and not saved', () => {
  const result = run('add', 'Oops', 'abc');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Error/);
  const list = run('list');
  assert.equal(list.status, 0);
  assert.doesNotMatch(list.stdout, /Oops/);
});
