---
title: Schema comparison
fullTitle: Compare two schemas
author: Fabio Di Stasio
description: "See the differences between two database schemas with Antares SQL, such as staging and production: tables, columns, indexes, views and routines side by side, on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server and DuckDB."
head:
   title: Compare two database schemas | Antares SQL
---

Is the production database missing a column that staging has? Antares compares the **structure** of two schemas and shows what is different: tables with their columns, indexes and keys, views, triggers and routines. From the differences it can write the [script that makes them equal](/docs/schema-comparison/migration-script/).

The comparison only reads: it changes nothing, and it doesn't read the rows.

## Compare

1. Right-click a schema in the explorer and choose **Compare with…**. A tab opens with that schema as the **Source**: how things should be.
2. Under **Destination** choose the connection and the schema to compare it with. If the connection is closed, Antares opens it.
3. Press **Compare**.

![Two schemas compared: the list of the differences and a view side by side](/images/docs/schema-comparison.webp){width="1920" height="1200"}

The two schemas can be on the same connection or on two different ones, but of the **same engine**. MySQL and MariaDB count as the same.

The arrow between the two sides swaps them. **Compare again** (<kbd>F5</kbd>) reads both schemas another time.

## Read the differences

The list on the left has every object, with a color and an icon:

| | Meaning |
|---|---|
| Green | **Only in the source**: the destination doesn't have it |
| Yellow | **Different** in the two schemas |
| Red | **Only in the destination** |

Equal objects are hidden: the **=** button above the list shows them. Select an object to see its details: the properties that change for a table, the two definitions side by side for a view or a routine.

A triangle marks what deserves attention if you make the destination equal to the source: a change that **can fail** because of the rows that are there, or one that **loses data**.

## Compare also

Some differences rarely matter, so Antares leaves them out and tells you how many there are. In the **Summary**, at the top of the list, **Compare also** adds them:

- order of the columns;
- comments;
- character sets and collations;
- definers;
- storage options of the tables.

The summary also lists what is **not compared**, for example partitions or extensions, when the schemas have any.

## Guides

- [Generate the migration script](/docs/schema-comparison/migration-script/): choose the differences, check the data, run the script.

## Good to know

- **After a restart** the tab is still there with the two schemas you chose: press **Compare** to read them again.
- **To move the rows too**, [copy the schema](/docs/import-export/copy/) instead.
