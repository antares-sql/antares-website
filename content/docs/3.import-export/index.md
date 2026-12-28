---
title: Import and export
fullTitle: Import and export SQL dumps
author: Fabio Di Stasio
description: "Back up, copy and move databases with Antares SQL: export schemas and tables to SQL dumps and import SQL scripts on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server and DuckDB."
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
| SQLite, Firebird SQL, SQL Server | Yes | Yes |
| DuckDB | Next version | Next version |

Antares also imports the dumps made by `mysqldump`, `mariadb-dump`, `pg_dump` (plain format) and pgAdmin.

## Guides

- [Export a schema or a table](/docs/import-export/export/): choose tables, structure and data, file format.
- [Import an SQL script](/docs/import-export/import/): run a dump against a schema, what happens on errors.
- [Import CSV, JSON and Parquet files](/docs/import-export/files/): add the rows of a data file to a table, or create a table from it (next version).
- [Copy a schema to another connection](/docs/import-export/copy/): without a file, also to a different engine (next version).

## Other kinds of export

- **Query results**: the **Export** button above the results of a query tab saves them as JSON, CSV, PHP array or SQL `INSERT` statements. From the next version, when the grid doesn't hold all the rows of the table or the query, a dialog asks whether to export only the rows shown or all of them. From the next version, the SQL `INSERT` export can also leave out the auto increment columns.
- **Saved connections**: **Settings → Data** exports your connections, not the databases, to a file encrypted with a password. From the next version it can also include notes, saved queries, open tabs, settings and theme.

Export and import run in the background: you can keep working in Antares meanwhile. From the next version, the **Tasks** icon in the bar on the left lists the running and finished ones, with their progress.
