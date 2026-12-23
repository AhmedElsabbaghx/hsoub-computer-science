import { checkQuery } from './helper.js';

checkQuery('2-novels', [{ title: 'Palace Walk' }, { title: 'The Alchemist' }]);
checkQuery('2-open-loans', [
  { id: 4, borrowed_on: '2026-11-10' },
  { id: 5, borrowed_on: '2026-11-20' },
  { id: 6, borrowed_on: '2026-12-01' },
]);
