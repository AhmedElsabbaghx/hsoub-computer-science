// Expense logic. Amounts are in Egyptian pounds.
// Expense: { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-24' }

export const CATEGORIES = ['food', 'transport', 'study', 'fun', 'other'];

// ---- Operators ----

// remaining(1000, 250) -> 750
export function remaining(budget, spent) {
  throw new Error('TODO: remaining');
}

// Percent of the budget that is spent, rounded to a whole number.
// spentPercent(1000, 255) -> 26
export function spentPercent(budget, spent) {
  throw new Error('TODO: spentPercent');
}

// ---- Control flow ----

// Under 50 -> 'small', from 50 up to and including 500 -> 'medium', over 500 -> 'large'
export function sizeOf(amount) {
  throw new Error('TODO: sizeOf');
}

// Sum of the amounts. sumAmounts([10, 20]) -> 30, sumAmounts([]) -> 0
export function sumAmounts(amounts) {
  throw new Error('TODO: sumAmounts');
}

// ---- Functions ----

// formatMoney(85) -> '85.00 EGP'. The currency can be changed: formatMoney(5, 'USD') -> '5.00 USD'
export function formatMoney(amount, currency) {
  throw new Error('TODO: formatMoney');
}

// Returns a function that checks whether an amount is over the limit.
// const over100 = makeLimitChecker(100); over100(150) -> true; over100(100) -> false
export function makeLimitChecker(limit) {
  throw new Error('TODO: makeLimitChecker');
}

// ---- Arrays ----

// New array with the expense at the end; the original stays unchanged.
export function addExpense(expenses, expense) {
  throw new Error('TODO: addExpense');
}

export function filterByCategory(expenses, category) {
  throw new Error('TODO: filterByCategory');
}

// Most expensive first; the original stays unchanged.
export function sortByAmount(expenses) {
  throw new Error('TODO: sortByAmount');
}

// ---- Objects ----

// { title, amount, category, date }; category defaults to 'other'.
export function createExpense({ title, amount, category, date }) {
  throw new Error('TODO: createExpense');
}

// totalsByCategory(list) -> { food: 120, study: 300 }  (only categories that appear)
export function totalsByCategory(expenses) {
  throw new Error('TODO: totalsByCategory');
}

// ---- General tools (strings, dates, numbers) ----

// A Date -> 'YYYY-MM-DD' in local time. toDateText(new Date(2026, 0, 5)) -> '2026-01-05'
export function toDateText(date) {
  throw new Error('TODO: toDateText');
}

// Expenses of one month: filterByMonth(list, '2026-12')
export function filterByMonth(expenses, month) {
  throw new Error('TODO: filterByMonth');
}

// ---- Errors ----

// Throws an Error when:
// - title is empty or only spaces
// - amount is not a finite number above zero
// - category is not in CATEGORIES
// Otherwise returns the expense unchanged.
export function validateExpense(expense) {
  throw new Error('TODO: validateExpense');
}
