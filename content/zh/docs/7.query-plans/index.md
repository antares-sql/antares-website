---
title: 查询计划
fullTitle: 查询计划
author: Fabio Di Stasio
description: "使用 Antares SQL 查看数据库如何执行查询：以步骤树显示计划，突出显示开销最大的步骤，按需测量实际耗时，支持 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 和 DuckDB。"
head:
   title: 查询计划 | Antares SQL
---

在执行查询之前，数据库会决定**如何**执行它：先读哪些表，是使用索引还是读取整张表，如何连接各行。这个决定就是**查询计划**。Antares 以步骤树的形式显示它，并突出显示开销最大的步骤，让慢查询告诉你时间花在了哪里。

使用查询计划可以：

- 了解查询为什么慢；
- 确认新建的索引是否真正被使用；
- 比较同一个查询的两种写法。

## 解释查询

在查询标签页中，把光标放在查询中，或选中查询，然后：

- 按 <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>（macOS 上为 <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>）；
- 或者打开 **运行** 旁边的箭头，选择 **Explain query**。编辑器的右键菜单和命令面板中也有同样的选项。

Antares 一次只解释一个查询：选中多个查询时，会提示你只选择一个。查询**不会被执行**：数据库只是为它制定计划，所以解释一条 `DELETE` 不会删除任何内容。

结果会在 **Plan** 视图中打开，旁边是 **Grid**。你自己编写的 `EXPLAIN`，只要 Antares 能读懂它的格式，也会在这里打开：例如 PostgreSQL 的 `EXPLAIN (FORMAT JSON)` 或 MySQL 的 `EXPLAIN FORMAT=JSON`。

![查询的执行计划：开销最大的步骤是全表扫描](/images/docs/query-plan.webp){width="1920" height="1200"}

## 阅读计划

树中的每一行是一个步骤：它做什么（**Seq Scan**、**Index lookup**、**Hash join**……）、使用哪张表或哪个索引、预计有多少行。一个步骤内部的步骤向它提供行：从最内层的步骤开始向上阅读。

- 右侧的条形显示每个步骤在总开销中的占比，测量了耗时则显示在总耗时中的占比。
- 开销最大的步骤（最多三个）标为 **#1**、**#2** 和 **#3**。**Go to the costliest step** 会选中第一个。
- 选中一个步骤，即可在 **Step details** 面板中查看它的全部详情：对象、索引、预计行数和实际行数、循环次数、开销、耗时，以及引擎提供的其他信息，例如过滤条件或连接条件。

可以用键盘操作这棵树：<kbd>↑</kbd> 和 <kbd>↓</kbd> 在步骤之间移动，<kbd>←</kbd> 和 <kbd>→</kbd>（或 <kbd>Enter</kbd>）折叠和展开步骤，详情会跟随选中的步骤。

需要关注：

- **对大表的全表扫描**（**Seq Scan**、**Full table scan**、**Table Scan**），而查询只读取少数几行：通常是过滤列或连接列上缺少索引。请参阅[加快查询](/zh/docs/query-plans/compare/)。
- **预计行数与实际行数相差很大**：数据库根据错误的统计信息制定了计划。更新统计信息（PostgreSQL 的 `ANALYZE`，MySQL 的 `ANALYZE TABLE`）可能会改变计划。
- **重复执行上千次的步骤**（**Loops**）：通常是逐行进行的连接。

## 实际耗时

首先显示的计划是**估算**：开销是引擎内部的数值，不是时间。**Measure real timings** 会执行查询，并显示每个步骤的实际行数和耗时。**Measure again** 会再测一次。

测量**会执行查询**。如果查询会修改数据（`INSERT`、`UPDATE`、`DELETE`……），Antares 会先询问；在只读连接上，只测量不修改数据的查询。如果想测量修改但不保留结果，请使用手动提交的标签页，测量后回滚。

## 引擎

| 引擎 | 估算计划 | 实际耗时 |
|---|---|---|
| PostgreSQL | 是 | 是 |
| MySQL | 是 | MySQL 8.0.18 起 |
| MariaDB | 是 | 是 |
| SQL Server | 是 | 是 |
| DuckDB | 是 | 是 |
| SQLite | 是，仅步骤 | 否 |
| Firebird SQL | 是，仅步骤 | 否 |

SQLite 和 Firebird SQL 提供步骤及其使用的索引，不提供行数和开销。

## 指南

- [加快查询](/zh/docs/query-plans/compare/)：将计划与上一个计划比较，打开表的索引，询问 AI 代理。
