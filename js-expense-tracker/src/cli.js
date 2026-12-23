// Command-line interface.
import { fileURLToPath } from 'node:url';
import {
  addExpense, createExpense, filterByCategory, filterByMonth, formatMoney, makeLimitChecker,
  remaining, sizeOf, sortByAmount, spentPercent, sumAmounts, toDateText, totalsByCategory, validateExpense,
} from './expenses.js';
import { loadExpenses, saveExpenses } from './storage.js';

const DATA_FILE = process.env.EXPENSES_FILE
  ?? fileURLToPath(new URL('../data/expenses.json', import.meta.url));

const HELP = `Commands:
  add <title> <amount> [category]   add an expense dated today
  list [category]                   show expenses
  top                               show the five most expensive
  summary <YYYY-MM> [budget]        totals of a month, by category
  help                              show this text`;

const amountsOf = (expenses) => expenses.map((expense) => expense.amount);

function printExpenses(expenses) {
  if (!expenses.length) console.log('No expenses.');
  for (const { date, title, amount, category } of expenses) {
    console.log(`${date}  ${formatMoney(amount).padStart(12)}  ${category.padEnd(9)}  ${title} (${sizeOf(amount)})`);
  }
}

async function add([title, amount, category]) {
  const expense = validateExpense(createExpense({
    title, amount: Number(amount), category, date: toDateText(new Date()),
  }));
  await saveExpenses(DATA_FILE, addExpense(await loadExpenses(DATA_FILE), expense));
  console.log(`Added: ${expense.title}, ${formatMoney(expense.amount)}`);
}

async function list([category]) {
  const expenses = await loadExpenses(DATA_FILE);
  printExpenses(category ? filterByCategory(expenses, category) : expenses);
}

async function top() {
  printExpenses(sortByAmount(await loadExpenses(DATA_FILE)).slice(0, 5));
}

async function summary([month, budgetText]) {
  if (!/^\d{4}-\d{2}$/.test(month ?? '')) throw new Error('Write the month as YYYY-MM, for example 2026-12.');
  const expenses = filterByMonth(await loadExpenses(DATA_FILE), month);
  const total = sumAmounts(amountsOf(expenses));

  for (const [category, amount] of Object.entries(totalsByCategory(expenses))) {
    console.log(`${category.padEnd(10)}${formatMoney(amount).padStart(14)}`);
  }
  console.log(`${'total'.padEnd(10)}${formatMoney(total).padStart(14)}`);

  if (budgetText === undefined) return;
  const budget = Number(budgetText);
  if (!Number.isFinite(budget) || budget <= 0) throw new Error('The budget must be a number above zero.');
  const overBudget = makeLimitChecker(budget);
  console.log(`${spentPercent(budget, total)}% of the budget, ${overBudget(total)
    ? `over by ${formatMoney(-remaining(budget, total))}`
    : `${formatMoney(remaining(budget, total))} left`}`);
}

const COMMANDS = { add, list, top, summary, help: () => console.log(HELP) };

try {
  const [name = 'help', ...args] = process.argv.slice(2);
  if (!Object.hasOwn(COMMANDS, name)) throw new Error(`Unknown command: ${name}. Try: npm start -- help`);
  await COMMANDS[name](args);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
