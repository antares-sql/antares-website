---
title: Charts
fullTitle: Charts of query results
author: Fabio Di Stasio
description: "Turn the results of a query into a line, bar, scatter or pie chart, or a single big number, with Antares SQL. No export, no spreadsheet: the chart draws the rows already loaded."
head:
   title: Charts of query results | Antares SQL
---

Antares can draw the results of a query as a **chart**: a line, bars, a scatter plot, a pie or a single big number. The chart is a second view of the rows you already have, next to the grid: switching between the two never runs the query again, and nothing leaves your computer.

Use charts to:

- see a trend over time, such as orders per day or sign-ups per month;
- compare categories, such as revenue by country or tickets by status;
- check at a glance a number you query every day.

## Your first chart

1. Open a query tab and write a query that returns a label and a number, for example:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Run it, then press **Chart** above the results, next to **Grid**.
3. Antares proposes a chart from the columns, here a bar for each category. Change the type, the columns or the options from the bar above the chart.

**Grid** brings the table back. The tab remembers the view you were on.

![The results of a query as a bar chart](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Guides

- [Create a chart](/docs/charts/create/): chart types, axes, series from a column, stacked and horizontal bars, zoom.
- [Save and share a chart](/docs/charts/save-share/): tabs, notes and `.sql` files keep the chart; copy or save it as an image.

## Good to know

- **Aggregations go in the SQL.** The chart draws the rows as the query returns them: use `GROUP BY`, `SUM()`, `COUNT()` and `ORDER BY` to shape them.
- **The first 1,000 rows.** A chart uses at most the first 1,000 rows of the result; the bar above the chart says so when there are more.
- **Every engine.** Charts work the same on MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server and DuckDB.
- **AI agents** can set a chart on a query tab for you, without ever seeing the values: see [Save and share](/docs/charts/save-share/#ai-agents).
