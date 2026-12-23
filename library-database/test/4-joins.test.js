import { checkQuery } from './helper.js';

checkQuery('4-who-has-what', [
  { name: 'Mona', title: 'Eloquent JavaScript' },
  { name: 'Salma', title: 'Clean Code' },
  { name: 'Salma', title: 'Palace Walk' },
], { anyOrder: true });
checkQuery('4-never-borrowed', [{ title: 'A Brief History of Time' }]);
checkQuery('4-loans-per-member', [
  { name: 'Mona', loans: 3 },
  { name: 'Salma', loans: 2 },
  { name: 'Omar', loans: 1 },
  { name: 'Youssef', loans: 0 },
]);
