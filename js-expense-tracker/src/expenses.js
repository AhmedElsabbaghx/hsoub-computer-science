// Expense logic. Amounts are in Egyptian pounds.
// Expense: { title: 'Lunch', amount: 85, category: 'food', date: '2026-12-24' }

export const CATEGORIES = ['food', 'transport', 'study', 'fun', 'other'];

// ---- Operators ----

export function remaining(budget, spent) {
  return budget - spent;
}

// Percent of the budget that is spent, rounded to a whole number.
export function spentPercent(budget, spent) {
  return Math.round((spent / budget) * 100);
}

// ---- Control flow ----

// Under 50 is small, from 50 to 500 is medium, over 500 is large.
export function sizeOf(amount) {
  if (amount < 50) return 'small';
  if (amount <= 500) return 'medium';
  return 'large';
}

export function sumAmounts(amounts) {
  let total = 0;
  for (const amount of amounts) total += amount;
  return total;
}

// ---- Functions ----

export function formatMoney(amount, currency = 'EGP') {
  return `${amount.toFixed(2)} ${currency}`;
}

// const over100 = makeLimitChecker(100); over100(150) -> true
export function makeLimitChecker(limit) {
  return (amount) => amount > limit;
}

// ---- Arrays ----

// New array with the expense at the end; the original stays unchanged.
export function addExpense(expenses, expense) {
  return [...expenses, expense];
}

export function filterByCategory(expenses, category) {
  return expenses.filter((expense) => expense.category === category);
}

// Most expensive first; the original stays unchanged.
export function sortByAmount(expenses) {
  return expenses.toSorted((a, b) => b.amount - a.amount);
}

// ---- Objects ----

export function createExpense({ title, amount, category = 'other', date }) {
  return { title, amount, category, date };
}

// totalsByCategory(list) -> { food: 120, study: 300 }  (only categories that appear)
export function totalsByCategory(expenses) {
  const totals = {};
  for (const { category, amount } of expenses) {
    totals[category] = (totals[category] ?? 0) + amount;
  }
  return totals;
}

// ---- General tools (strings, dates, numbers) ----

// A Date -> 'YYYY-MM-DD' in local time.
export function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Expenses of one month: filterByMonth(list, '2026-12')
export function filterByMonth(expenses, month) {
  return expenses.filter((expense) => expense.date.startsWith(month));
}

// ---- Errors ----

// Returns the expense unchanged, or throws an Error that says what is wrong.
export function validateExpense(expense) {
  const { title, amount, category } = expense;
  if (!title?.trim()) throw new Error('The title is required.');
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('The amount must be a number above zero.');
  if (!CATEGORIES.includes(category)) {
    throw new Error(`Unknown category "${category}". Use one of: ${CATEGORIES.join(', ')}.`);
  }
  return expense;
}
