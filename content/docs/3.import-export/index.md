---
title: Import and export
fullTitle: Import and export SQL dumps
author: Fabio Di Stasio
description: "Back up, copy and move databases with Antares SQL: export schemas and tables to SQL dumps and import SQL scripts on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL and SQL Server."
head:
   title: Import and export SQL dumps | Antares SQL
---

Antares can save a schema, or some of its tables, to an **SQL dump**: a text file with the statements that recreate the structure and insert the data. It can also run an SQL script against a schema, for example a dump made by Antares or by `mysqldump` and `pg_dump`.

Use them to:

- back up a database before a risky change;
- copy a database from production to your computer, or the other way round;
- share a sample database with your team.

| Engine | Export | Import |
|---|---|---|
| MySQL and MariaDB | Yes | Yes |
| PostgreSQL | Yes | Yes |
| SQLite, Firebird SQL, SQL Server | From Antares 0.7.36 | From Antares 0.7.36 |

Antares 0.7.36 also imports the dumps made by `mysqldump`, `mariadb-dump`, `pg_dump` (plain format) and pgAdmin. It is in beta at the moment: see [Installation](/docs/installation/#stable-beta-and-nightly).

## Guides

- [Export a schema or a table](/docs/import-export/export/): choose tables, structure and data, file format.
- [Import an SQL script](/docs/import-export/import/): run a dump against a schema, what happens on errors.

## Other kinds of export

- **Query results**: the **Export** button above the results of a query tab saves them as JSON, CSV, PHP array or SQL `INSERT` statements.
- **Saved connections**: **Settings → Data** exports your connections, not the databases, to a file encrypted with a password.

Export and import run in the background, in a separate process: you can keep working in Antares meanwhile.
