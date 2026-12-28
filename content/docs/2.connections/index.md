---
title: Connections
fullTitle: Connect to a database
author: Fabio Di Stasio
description: Create a connection in Antares SQL to MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server or DuckDB. Common options, read-only mode, saved credentials and folders.
head:
   title: Connect to a database | Antares SQL
---

A connection holds everything Antares needs to reach a database: engine, address, credentials and options. Connections are saved on your computer and appear in the bar on the left; you can keep several of them open at the same time, each one in its own workspace.

## Create a connection

1. Click the **+** button (**Add connection**) in the bar on the left.
2. Give it a **Connection name** and choose the **Client**, that is the database engine.
3. Fill in the address and the credentials. Each engine has its own page below.
4. Press **Test** to check that Antares can connect, then **Save**.

![A new connection: the list of the database engines](/images/docs/new-connection.webp){width="1920" height="1200"}

The connection appears in the left bar. Select it and press **Connect**.

| Engine | Default port | Guide |
|---|---|---|
| MySQL and MariaDB | 3306 | [MySQL and MariaDB](/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/docs/connections/postgresql/) |
| SQLite | (a file) | [SQLite](/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/docs/connections/firebird/) |
| SQL Server and Azure SQL | 1433 | [SQL Server](/docs/connections/sqlserver/) |
| DuckDB | (a file) | [DuckDB](/docs/connections/duckdb/) |

A database that is not directly reachable, for example behind a firewall, can be reached through an [SSH tunnel](/docs/connections/ssh-tunnel/). Encrypted connections are set up in the [SSL](/docs/connections/ssl/) tab.

## Common options

**Ask for credentials**: Antares doesn't save the user and password, and asks for them every time you connect. Useful on shared computers or for production accounts.

**Read-only mode** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): the session is opened read-only by the database itself, so no query of yours can change data or structure, not even one typed by mistake. Good for browsing a production database.

**Single connection** (MySQL, MariaDB, SQL Server): Antares uses one connection to the server instead of a small pool. Turn it on when the server allows few connections per user.

## Edit a connection

Select a closed connection in the left bar: its settings are shown instead of the tabs. Change them, **Save**, then **Connect**. If the connection is open, right-click it and choose **Disconnect** first.

## Organize connections

- **Folders**: drag a connection onto another one to create a folder, or right-click a connection and choose **New folder** or **Move to**. Right-click a folder to change its name and color.
- **Appearance**: right-click a connection and choose **Appearance** to give it a label and an icon, also one of your own. A distinct icon for production databases helps avoid mistakes.
- **Duplicate**: right-click a connection and choose **Duplicate** to start from a copy.
- **Move to another computer**: **Settings → Data** exports your connections to a file encrypted with a password, and imports them on the other computer. From the next version it can also include notes, saved queries, open tabs, settings and theme.

## Where passwords are stored

Connections and passwords stay on your computer, encrypted with a key protected by your operating system. They are never sent anywhere, not even to an [AI agent](/docs/ai-agents/).

## When the connection fails

| Message | Likely cause |
|---|---|
| `ECONNREFUSED` | Nothing is listening on that host and port: check the port, and that the server accepts remote connections. |
| `ETIMEDOUT` or a long wait | A firewall blocks the port: open it, or use an [SSH tunnel](/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | The host name can't be resolved: check it, or use the IP address. |
| Access denied, authentication failed | Wrong user or password, or the user is not allowed from your address. |
| Certificate errors | See [SSL](/docs/connections/ssl/). |

The console at the bottom of the window (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> on macOS) shows the queries Antares runs and the full errors.
