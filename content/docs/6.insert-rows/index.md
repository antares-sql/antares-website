---
title: Insert rows
fullTitle: Insert rows into a table
author: Fabio Di Stasio
description: "Insert one row or up to 1,000 at once with Antares SQL: choose for each column the database default, NULL, a value or generated fake data, duplicate a row, preview before inserting."
head:
   title: Insert rows into a table | Antares SQL
---

Antares inserts rows into a table from a single dialog: one row typed by hand, a copy of an existing row, or up to 1,000 rows of **fake data** to fill a test database. You decide, column by column, where each value comes from.

## Open the dialog

- Open a table, then press **Insert rows** in the bar above the data.
- Or right-click a row and choose **Duplicate**: the dialog opens with the values of that row, ready to change and insert.

![The dialog to insert rows into a table](/images/docs/insert-rows.webp){width="1920" height="1200"}

## The origin of each column

Every column of the table is a row of the dialog, with its type, the **PK**, **AI** (auto increment) and **FK** badges, and an **Origin**:

| Origin | What gets inserted |
|---|---|
| **Default** | Nothing: the column is left out of the `INSERT` and the database applies its default. The default is shown in grey, for example `auto_increment`, `CURRENT_TIMESTAMP` or `NULL`. |
| **NULL** | `NULL`. Offered only for nullable columns. |
| **Value** | The value you type. Dates and times have a mask, foreign keys and enums a list of their values, binary columns a **Browse** button to load a file. |
| **Generate** | A fake value, new for every row. See [Fake data](/docs/insert-rows/fake-data/). |

Antares picks the starting origin for you: **Default** for columns the database fills by itself (auto increment, generated columns, `ON UPDATE` timestamps) or that have a default, **Value** for the others. Generated columns can only be left to the database.

Columns marked with a red **\*** are **required**: they have no default and don't accept `NULL`. While one of them is on **Default**, or a column is on **Generate** without a generator, the dialog says which one and **Insert** stays disabled.

## Insert

Set how many rows in **Rows** (from 1 to 1,000) and press **Insert N rows**. All the rows are written with a single `INSERT`: if the database refuses one of them, for example for a duplicate key, nothing is inserted and the error says why.

When you duplicate a row, the copy keeps every value except the columns the database fills by itself, which go back to **Default**: change the primary key, or any unique column, before inserting.

## Guides

- [Fake data](/docs/insert-rows/fake-data/): generators, **Fill with fake data**, language of the data, preview, foreign keys.

## Good to know

- **Every engine.** The dialog works the same on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server and DuckDB.
- **Triggers still run.** A trigger can change what you inserted: in the Sakila sample database, `customer.create_date` is always set to the current time.
- **Keyboard.** <kbd>Tab</kbd> moves through the origins and the values, the arrows pick an option, typing in a generator list filters it, <kbd>Esc</kbd> closes an open list first and the dialog then.
