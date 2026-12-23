# js-expense-tracker

Practice project for the "Programming Basics" track: a personal expense tracker for the terminal,
in plain JavaScript (Node.js, no packages). Add expenses, group them by category, see monthly totals.

**Status:** in progress; tests written, functions not implemented yet.

## Files
- `PLAN.md` – what is planned and which test covers it.
- `src/expenses.js` – the logic. `src/storage.js` – reading and saving JSON. `src/cli.js` – the commands.
- `test/` – one test file per part of the track.
- `data/expenses.json` – created by the app; not committed.

## How to run
```bash
node --test test/1-operators.test.js   # one part
npm test                               # everything
npm start -- help                      # the app
```
