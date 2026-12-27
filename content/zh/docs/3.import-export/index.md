---
title: 导入和导出
fullTitle: 导入和导出 SQL 转储
author: Fabio Di Stasio
description: 使用 Antares SQL 备份、复制和迁移数据库：在 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 和 DuckDB 上将模式和表导出为 SQL 转储，或导入 SQL 脚本。
head:
   title: 导入和导出 SQL 转储 | Antares SQL
---

Antares 可以将模式或其中的部分表保存为 **SQL 转储**：这是一个包含重建结构和插入数据语句的文本文件。它也可以对模式运行 SQL 脚本，例如由 Antares、`mysqldump` 或 `pg_dump` 创建的转储。

用途包括：

- 在进行高风险修改前备份数据库；
- 将数据库从生产环境复制到你的电脑，或反向复制；
- 与团队共享示例数据库。

| 引擎 | 导出 | 导入 |
|---|---|---|
| MySQL 和 MariaDB | 支持 | 支持 |
| PostgreSQL | 支持 | 支持 |
| SQLite、Firebird SQL、SQL Server | 自 Antares 0.7.36 起支持 | 自 Antares 0.7.36 起支持 |
| DuckDB | 下一版本 | 下一版本 |

Antares 0.7.36 及更高版本还可导入由 `mysqldump`、`mariadb-dump`、纯文本格式的 `pg_dump` 和 pgAdmin 创建的转储。目前这些功能处于 Beta 阶段；详见[安装指南](/zh/docs/installation/#稳定版beta-版和-nightly-版)。

## 指南

- [导出模式或表](/zh/docs/import-export/export/)：选择表、结构和数据以及文件格式。
- [导入 SQL 脚本](/zh/docs/import-export/import/)：对模式运行转储，以及发生错误时的处理方式。
- [导入 CSV、JSON 和 Parquet 文件](/zh/docs/import-export/files/)：将数据文件的行添加到表中，或根据文件创建表（下一版本）。
- [将模式复制到另一个连接](/zh/docs/import-export/copy/)：无需文件，也可复制到不同的引擎（下一版本）。

## 其他导出类型

- **查询结果**：查询标签页结果上方的 **导出** 按钮可将结果保存为 JSON、CSV、PHP 数组或 SQL `INSERT` 语句。从下一版本起，当表格没有包含表或查询的所有行时，会弹出对话框询问只导出显示的行还是全部行。
- **已保存的连接**：**设置 → 数据**可将连接（而不是数据库）导出为受密码加密的文件。

导出和导入会在后台独立进程中运行；此期间你仍可继续使用 Antares。从下一版本起，左侧栏中的 **Tasks** 图标会列出正在运行和已完成的任务及其进度。
