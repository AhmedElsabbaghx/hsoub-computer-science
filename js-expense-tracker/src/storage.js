// Expenses are kept in a JSON file.
import { readFile, writeFile } from 'node:fs/promises';

// Returns the saved array, or [] when the file does not exist yet.
// Any other problem (such as broken JSON) throws, so data is never lost silently.
export async function loadExpenses(path) {
  let text;
  try {
    text = await readFile(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  return JSON.parse(text);
}

// Saves the array as readable JSON (2-space indent).
export async function saveExpenses(path, expenses) {
  await writeFile(path, `${JSON.stringify(expenses, null, 2)}\n`);
}
