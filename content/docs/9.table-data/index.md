---
title: Table data
fullTitle: Browse and edit table data
author: Fabio Di Stasio
description: "Edit the data of a table with Antares SQL and review the changes and their SQL before saving them. Favorite tables, search with regular expressions, exact row counts, columns copied as an SQL list."
head:
   title: Browse and edit table data | Antares SQL
---

Double-click a table in the explorer to open its data. This guide shows how to change it safely, and some ways to get to the rows you need sooner.

## Review the changes before saving

Double-click a cell to edit it. The new value is **not saved yet**: the cell is highlighted, and a bar under the grid counts the changes.

![Two changed cells, with the bar to review and save them](/images/docs/table-changes.webp){width="1920" height="1200"}

- **SQL preview** shows the statements that will run.
- **Save** writes all the changes in a single transaction: if one is refused, none is saved.
- **Discard** drops them all. To undo a single cell, right-click it and choose **Restore original value**.

The rows of views can't be edited.

Do you prefer each cell to be saved as soon as you leave it? Turn off **Confirm data changes** in **Settings → General**.

## Count the rows

The number of rows is exact up to 100,000. Beyond that the count could take long, so Antares shows an estimate with **≈**, or **> 100,000**: press the number, **Count all the rows**, to have the exact one. The count follows the filters.

## From the table to a query

**Open as query** opens a query tab with the `SELECT` of the rows you see: filters, order and visible columns included. Handy to start from a filter and go on with a `JOIN`.

## Copy a column

Right-click the header of a column and choose **Copy column**:

- **SQL list**: `1, 2, 3` or `'a', 'b'`, ready for an `IN (…)`;
- **One per line**: for a text or a spreadsheet.

To copy only some values, select their rows and use **Copy** in the menu of the cells.

## Find tables sooner

- **Favorites**: right-click a table or a view and choose **Add to favorites**. It stays at the top of the explorer, also when its schema is closed.
- **Regular expressions**: the **.\*** button in the search field of the explorer. `^order` finds the tables that start with "order", `_log$` the ones that end with "_log".

## See also

- [Insert rows](/docs/insert-rows/), also with fake data.
- [Import CSV, JSON and Parquet files](/docs/import-export/files/) into a table.
