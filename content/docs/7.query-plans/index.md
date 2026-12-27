---
title: Query plans
fullTitle: Query plans
author: Fabio Di Stasio
description: "See how the database runs a query with Antares SQL: the plan as a tree of steps, the costliest ones highlighted, real timings measured on demand, on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server and DuckDB."
head:
   title: Query plans | Antares SQL
---

Before running a query, the database decides **how** to run it: which tables to read first, whether to use an index or read the whole table, how to join the rows. That decision is the **query plan**. Antares shows it as a tree of steps, with the costliest ones highlighted, so a slow query tells you where its time goes.

Use the plan to:

- understand why a query is slow;
- check that a new index is really used;
- compare two ways of writing the same query.

## Explain a query

In a query tab, put the cursor in the query, or select it, and:

- press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> on macOS);
- or open the arrow next to **Run** and choose **Explain query**. The same item is in the right-click menu of the editor and in the command palette.

Antares explains one query at a time: with several queries selected, it asks you to select only one. The query is **not run**: the database only plans it, so explaining a `DELETE` deletes nothing.

The result opens in the **Plan** view, next to **Grid**. An `EXPLAIN` you write yourself opens there too, when Antares can read its format: for example `EXPLAIN (FORMAT JSON)` on PostgreSQL or `EXPLAIN FORMAT=JSON` on MySQL.

![The plan of a query: the costliest step is a full scan of a table](/images/docs/query-plan.webp){width="1920" height="1200"}

## Read the plan

Each row of the tree is a step: what it does (**Seq Scan**, **Index lookup**, **Hash join**…), the table or index it uses, and how many rows it expects. The steps inside a step feed it their rows: read the tree from the innermost steps up.

- The bar on the right shows the share of each step in the total cost, or in the total time when timings are measured.
- The costliest steps, up to three, are marked **#1**, **#2** and **#3**. **Go to the costliest step** selects the first one.
- Select a step to see all its details in the **Step details** panel: object, index, estimated and real rows, loops, cost, time, and what the engine adds, such as the filter or the join condition.

The tree works with the keyboard: <kbd>↑</kbd> and <kbd>↓</kbd> move between steps, <kbd>←</kbd> and <kbd>→</kbd> (or <kbd>Enter</kbd>) close and open them, and the details follow the selected step.

What to look for:

- **A full scan of a large table** (**Seq Scan**, **Full table scan**, **Table Scan**) where the query reads only a few rows: an index on the filtered or joined columns is often missing. See [Make a query faster](/docs/query-plans/compare/).
- **Estimated rows very far from the real ones**: the database planned on wrong statistics. Updating them (`ANALYZE` on PostgreSQL, `ANALYZE TABLE` on MySQL) can change the plan.
- **A step repeated thousands of times** (**Loops**): usually a join done row by row.

## Real timings

The plan shown first is an **estimate**: the cost is a number of the engine, not a time. **Measure real timings** runs the query and shows, for each step, the real rows and the time spent. **Measure again** repeats it.

Measuring **runs the query**. If it changes data (`INSERT`, `UPDATE`, `DELETE`…), Antares asks first; on read-only connections it measures only queries that don't change data. To measure a change without keeping it, use a tab with manual commit and roll back afterwards.

## Engines

| Engine | Estimated plan | Real timings |
|---|---|---|
| PostgreSQL | Yes | Yes |
| MySQL | Yes | From MySQL 8.0.18 |
| MariaDB | Yes | Yes |
| SQL Server | Yes | Yes |
| DuckDB | Yes | Yes |
| SQLite | Yes, steps only | No |
| Firebird SQL | Yes, steps only | No |

SQLite and Firebird SQL give the steps and the indexes they use, without rows or costs.

## Guides

- [Make a query faster](/docs/query-plans/compare/): compare a plan with the previous one, open the indexes of a table, ask the AI agent.
