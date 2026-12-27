---
title: 插入行
fullTitle: 向表中插入行
author: Fabio Di Stasio
description: 使用 Antares SQL 一次插入一行或最多 1,000 行：可为每列选择数据库默认值、NULL、值或生成的假数据，复制行，并在插入前预览。
head:
   title: 向表中插入行 | Antares SQL
---

Antares 通过一个对话框向表中插入行：手动输入一行、复制现有行，或最多插入 1,000 行**假数据**以填充测试数据库。你可以逐列决定每个值的来源。

## 打开对话框

- 打开表，然后点击数据上方工具栏中的**插入多行**。
- 或右键点击行并选择**重复**：对话框会打开并填入该行的值，供你修改和插入。

![向表中插入行的对话框](/images/docs/insert-rows.webp){width="1920" height="1200"}

## 每列的来源

表中的每一列都会在对话框中显示为一行，包含类型、**PK**、**AI**（自动递增）和 **FK** 徽章，以及值的来源（**Origin**）：

| Origin | 插入内容 |
|---|---|
| **Default** | 不写入该列：列不会出现在 `INSERT` 中，数据库会应用默认值。默认值以灰色显示，例如 `auto_increment`、`CURRENT_TIMESTAMP` 或 `NULL`。 |
| **NULL** | 插入 `NULL`。仅适用于可空列。 |
| **Value** | 你输入的值。日期和时间有输入格式；外键和枚举使用值列表；二进制列提供 **浏览** 按钮以加载文件。 |
| **Generate** | 假值，每行生成一个新值；详见[假数据](/zh/docs/insert-rows/fake-data/)。 |

Antares 会为你选择初始来源：数据库自行填充的列（自动递增、生成列、`ON UPDATE` 时间戳）或具有默认值的列使用 **Default**，其他列使用 **Value**。生成列只能交由数据库生成。

标有红色 **\*** 的列为**必填**：它们没有默认值，也不接受 `NULL`。只要必填列仍设为 **Default**，或者某列设为 **Generate** 却没有生成器，对话框都会提示该列，并禁用 **Insert**。

## 插入

在 **Rows** 中设置行数（1 到 1,000），然后点击 **Insert N rows**。所有行会通过一次 `INSERT` 写入；如果数据库拒绝其中任意一行（例如重复键），则不会插入任何行，并会说明原因。

复制行时，新副本保留除数据库自行填充的列之外的全部值；这些列会恢复为 **Default**。插入前请修改主键或任意唯一列。

## 指南

- [假数据](/zh/docs/insert-rows/fake-data/)：生成器、**Fill with fake data**、数据语言、预览、外键。

## 注意事项

- **适用于所有引擎**：该对话框在 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 和 DuckDB 上的工作方式相同。
- **触发器仍会运行**：触发器可能会修改你插入的值；例如在 Sakila 示例数据库中，`customer.create_date` 始终会被设置为当前时间。
- **键盘操作**：<kbd>Tab</kbd>可在来源和值之间移动；方向键可选择选项；在生成器列表中输入文字可过滤；<kbd>Esc</kbd>先关闭打开的列表，再次按下则关闭对话框。
