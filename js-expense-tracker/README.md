# js-expense-tracker

Practice project for the "Programming Basics" track: a personal expense tracker for the terminal,
in plain JavaScript (Node.js, no packages). Add expenses, group them by category, see monthly totals.

**Status:** done.

## Files
- `src/expenses.js` – the logic. `src/storage.js` – reading and saving JSON. `src/cli.js` – the commands.
- `test/` – one test file per part of the track.
- `data/expenses.json` – created by the app; not committed.

## How to run
```bash
node --test test/1-operators.test.js   # one part
npm test                               # everything
npm start -- add Lunch 85 food         # add an expense
npm start -- summary 2026-12 3000      # month totals against a budget
npm start -- help                      # all commands
```
