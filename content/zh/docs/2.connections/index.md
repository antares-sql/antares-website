---
title: 连接
fullTitle: 连接到数据库
author: Fabio Di Stasio
description: 在 Antares SQL 中创建连接，以连接 MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Server 或 DuckDB；介绍通用选项、只读模式、已保存的凭据和文件夹。
head:
   title: 连接到数据库 | Antares SQL
---

连接保存了 Antares 访问数据库所需的全部信息：数据库引擎、地址、凭据和选项。连接保存在你的电脑上，并显示在左侧栏中；你可以同时打开多个连接，每个连接都有独立的工作区。

## 创建连接

1. 点击左侧栏中的 **+** 按钮（**添加连接**）。
2. 输入**连接名称**，并选择**数据库类型**，即数据库引擎。
3. 填写地址和凭据；各数据库引擎的详细设置见下方对应页面。
4. 点击 **测试** 检查 Antares 是否能够连接，然后点击 **保存**。

![新建连接：数据库引擎列表](/images/docs/new-connection.webp){width="1920" height="1200"}

连接会出现在左侧栏中。选中连接后点击 **连接**。

| 引擎 | 默认端口 | 指南 |
|---|---|---|
| MySQL 和 MariaDB | 3306 | [MySQL 和 MariaDB](/zh/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/zh/docs/connections/postgresql/) |
| SQLite | （文件） | [SQLite](/zh/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/zh/docs/connections/firebird/) |
| SQL Server 和 Azure SQL | 1433 | [SQL Server](/zh/docs/connections/sqlserver/) |
| DuckDB | （文件） | [DuckDB](/zh/docs/connections/duckdb/) |

无法直接访问的数据库（例如位于防火墙后）可以通过 [SSH 隧道](/zh/docs/connections/ssh-tunnel/)访问；加密连接可在 [SSL](/zh/docs/connections/ssl/) 标签页中配置。

## 通用选项

**询问凭据**：Antares 不保存用户名和密码，每次连接时都会询问。适用于共享电脑或生产环境账户。

**只读模式**（MySQL、MariaDB、PostgreSQL、SQLite、DuckDB）：数据库会以只读方式打开会话，因此无论是否误输入，你的任何查询都不能修改数据或结构。适合浏览生产数据库。

**单一连接**（MySQL、MariaDB、SQL Server）：Antares 与服务器只建立一个连接，而不是使用小型连接池。当服务器限制每个用户的连接数时可启用此选项。

## 编辑连接

在左侧栏中选择一个未打开的连接，此时会显示该连接的设置，而不是标签页。修改后点击 **保存**，再点击 **连接**。如果连接已打开，请先右键点击并选择 **断开连接**。

## 组织连接

- **文件夹**：将一个连接拖到另一个连接上即可创建文件夹，也可以右键连接并选择 **新文件夹** 或 **移动到**。右键文件夹可修改名称和颜色。
- **外观**：右键连接并选择 **外观**，可设置标签和图标，也可以使用自定义图标。为生产数据库设置醒目的图标有助于避免误操作。
- **重复**：右键连接并选择 **重复**，即可基于副本创建新连接。
- **迁移到另一台电脑**：**设置 → 数据**可将连接导出为受密码加密的文件，然后在另一台电脑上导入。从下一版本起，还可以包含笔记、已保存的查询、打开的标签页、设置和主题。

## 密码的存储位置

连接和密码保留在你的电脑上，并使用受操作系统保护的密钥进行加密。它们不会发送到任何地方，甚至不会发送给 [AI 智能体](/zh/docs/ai-agents/)。

## 连接失败时

| 消息 | 可能原因 |
|---|---|
| `ECONNREFUSED` | 主机和端口没有监听服务：检查端口，并确认服务器允许远程连接。 |
| `ETIMEDOUT` 或长时间等待 | 防火墙阻止了该端口：开放端口，或使用 [SSH 隧道](/zh/docs/connections/ssh-tunnel/)。 |
| `ENOTFOUND` | 主机名无法解析：检查主机名，或使用 IP 地址。 |
| Access denied、authentication failed | 用户名或密码错误，或者该用户不允许从你的地址连接。 |
| 证书错误 | 请参阅 [SSL](/zh/docs/connections/ssl/)。 |

窗口底部的控制台（<kbd>Ctrl</kbd>+<kbd>F12</kbd>，macOS 上为 <kbd>Cmd</kbd>+<kbd>F12</kbd>）会显示 Antares 执行的查询和完整错误。
