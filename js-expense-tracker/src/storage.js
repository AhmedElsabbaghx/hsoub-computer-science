// Expenses are kept in a JSON file.
import { readFile, writeFile } from 'node:fs/promises';

// Returns the saved array, or [] when the file does not exist yet.
// Any other problem (such as broken JSON) throws, so data is never lost silently.
export async function loadExpenses(path) {
  throw new Error('TODO: loadExpenses');
}

// Saves the array as readable JSON (2-space indent).
export async function saveExpenses(path, expenses) {
  throw new Error('TODO: saveExpenses');
}
