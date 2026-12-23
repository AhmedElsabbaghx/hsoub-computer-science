// Command-line interface.
import { fileURLToPath } from 'node:url';

const DATA_FILE = process.env.EXPENSES_FILE
  ?? fileURLToPath(new URL('../data/expenses.json', import.meta.url));

const HELP = `Commands:
  add <title> <amount> [category]   add an expense dated today
  list [category]                   show expenses
  summary <YYYY-MM>                 totals of a month, by category
  help                              show this text`;

async function main([command = 'help', ...args]) {
  switch (command) {
    case 'help':
      console.log(HELP);
      break;
    // TODO: add, list, summary
    default:
      throw new Error(`Unknown command: ${command}. Try: npm start -- help`);
  }
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
