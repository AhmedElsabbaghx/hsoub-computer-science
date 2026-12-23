// Rebuild data/library.db from schema.sql and seed.sql. Existing data is replaced.
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createLibrary } from './db.js';

const path = fileURLToPath(new URL('../data/library.db', import.meta.url));
rmSync(path, { force: true });
createLibrary(path).close();
console.log('Created data/library.db');
