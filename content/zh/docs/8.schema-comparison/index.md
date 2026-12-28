---
title: 模式比较
fullTitle: 比较两个模式
author: Fabio Di Stasio
description: "使用 Antares SQL 查看两个数据库模式之间的差异，例如预发布环境与生产环境：并排显示表、列、索引、视图和例程，支持 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 和 DuckDB。"
head:
   title: 比较两个数据库模式 | Antares SQL
---

生产数据库是否缺少预发布环境中已有的列？Antares 会比较两个模式的**结构**并显示不同之处：表及其列、索引和键，以及视图、触发器和例程。根据这些差异，它可以编写[使两者一致的脚本](/zh/docs/schema-comparison/migration-script/)。

比较只进行读取：不会更改任何内容，也不会读取表中的行。

该标签页的部分标签在应用中尚未翻译：本指南按你看到的原文引用。

## 进行比较

1. 在资源管理器中右键单击模式，选择 **Compare with…** 。随后会打开一个标签页，该模式作为 **Source** （来源），即期望的状态。
2. 在 **Destination** （目标）中选择要比较的连接和模式。如果连接已关闭，Antares 会将其打开。
3. 点击 **Compare** 。

![两个模式的比较：差异列表和并排显示的视图](/images/docs/schema-comparison.webp){width="1920" height="1200"}

两个模式可以位于同一连接，也可以位于不同的连接，但必须属于**相同的引擎**。MySQL 和 MariaDB 视为相同的引擎。

两侧之间的箭头可以互换来源和目标。 **Compare again** （<kbd>F5</kbd>）会重新读取两个模式。

## 查看差异

左侧列表包含所有对象，并带有颜色和图标：

| | 含义 |
|---|---|
| 绿色 | **Only in the source** ：目标中没有 |
| 黄色 | **Different** ：两个模式中不同 |
| 红色 | **Only in the destination** ：仅存在于目标 |

相同的对象默认隐藏：点击列表上方的 **=** 按钮即可显示。选择一个对象可查看详情：对于表，显示发生变化的属性；对于视图或例程，并排显示两个定义。

三角形标记表示在使目标与来源一致时需要注意的内容：因现有的行而**可能失败**的更改，或会**丢失数据**的更改。

## 同时比较

有些差异通常并不重要：Antares 会将其略去，并告诉你有多少处。在列表顶部的 **Summary** （摘要）中， **Compare also** 可以添加这些内容：

- 列的顺序；
- 注释；
- 字符集和排序规则；
- 定义者（definer）；
- 表的存储选项。

如果模式中包含分区或扩展等**不参与比较**的内容，摘要也会列出。

## 指南

- [生成迁移脚本](/zh/docs/schema-comparison/migration-script/)：选择差异、检查数据、运行脚本。

## 注意事项

- **重新启动后**，标签页仍会保留你选择的两个模式：点击 **Compare** 重新读取。
- **如果还要传输行**，请[复制模式](/zh/docs/import-export/copy/)。
