# library-database

Practice project for the "Databases" track: a small library with books, members and loans in SQL,
used from Node.js, plus book reviews in MongoDB (NoSQL).

**Status:** in progress; tests written, schema, queries and functions not finished yet.

## Files
- `PLAN.md` – what is planned and which test covers it.
- `sql/schema.sql` – the tables. `sql/seed.sql` – sample data. `sql/queries/` – one file per question.
- `src/library.js` – borrow and return a book. `src/reviews.js` – reviews in MongoDB.
- `src/db.js`, `src/setup.js` – open the database and fill it.
- `test/` – one test file per part of the track.

## How to run
SQL runs on SQLite, which is built into Node.js. The reviews need MongoDB and the `mongodb` package.

```bash
node --test test/1-schema.test.js   # one part
npm run setup                       # create data/library.db with the sample data
sqlite3 -box data/library.db        # open it in the SQLite shell
```
