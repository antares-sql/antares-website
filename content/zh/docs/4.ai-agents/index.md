---
title: AI 智能体
fullTitle: Antares SQL 中的 AI 智能体
author: Fabio Di Stasio
description: 使用你自己的 AI 智能体（通过 Ollama 运行的本地模型、Claude 或 GitHub Copilot）读取数据库结构，并在 Antares SQL 中编写查询。智能体永远不会运行 SQL。
head:
   title: AI 智能体 | Antares SQL
---

Antares 可以与你选择的 AI 智能体协作：它读取数据库的结构，并在查询标签页中编写 SQL。**智能体永远不会运行查询**：由你阅读它编写的内容，并决定是否运行。

此功能是可选的实验性功能，可在 Beta 版和 Nightly 版中使用。在你写下消息之前，不会向智能体发送任何内容。

此功能在应用中的标签目前仍为英文，本指南按你看到的样子原样引用。

## 选择智能体

Antares 没有自己的 AI 服务：你使用的是自己已有的智能体，以及它自己的账户和限额。

| 智能体 | 运行位置 | 费用 | 指南 |
|---|---|---|---|
| **Ollama**（内置） | 你的电脑 | 免费 | [使用 Ollama 运行本地模型](/zh/docs/ai-agents/ollama/) |
| **Claude** | Anthropic 的云端 | 你的 Claude 订阅 | [Claude](/zh/docs/ai-agents/claude/) |
| **GitHub Copilot** | GitHub 的云端 | 你的 Copilot 方案 | [GitHub Copilot](/zh/docs/ai-agents/copilot/) |

如果数据不能离开你的电脑，请使用 Ollama：模型在本地运行，Antares 直接与它通信。

## 启用

1. 打开**设置 → AI agents**，开启 **Enable AI agents**。
2. 在 **Add an agent** 下选择一个智能体，然后点击**新增**。对应的指南会说明需要先安装什么。
3. 点击 **Test**：Antares 会启动智能体，并检查它能否使用 Antares 的工具。
4. 在连接中允许该智能体：在未连接状态下打开连接，进入 **AI** 标签页并开启 **Allow AI agent**。
5. 建立连接，然后通过标题栏中的按钮或 <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> 打开聊天。

![AI 智能体设置，已添加 Ollama 和 Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

每个连接的智能体默认都是关闭的：由你决定它可以查看哪里。

## Flatpak 和 Snap

在 Linux 上，Claude、GitHub Copilot 和自定义智能体是安装在系统中的程序，位于 Antares 的 Flatpak 和 Snap 版本的沙箱之外。内置的 Ollama 智能体在所有版本中都能使用，无需额外步骤。

- **Flatpak**：Antares 会在你的系统上启动智能体，但 Flatpak 需要先获得你的许可。在终端中运行一次以下命令，然后重启 Antares：

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  使用 [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"} 时：选择 Antares SQL，并在 **Session Bus → Talks** 下添加 `org.freedesktop.Flatpak`。没有此权限时，**Test** 和聊天会中止，并提示 “The agent command was not found”。

  此权限允许 Antares 启动系统中的任何程序，而不仅仅是智能体：请仅在使用 Claude、Copilot 或自定义智能体时添加。移除该权限：

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**：其沙箱无法启动系统中安装的程序，因此只能使用 Ollama 智能体。要使用 Claude、Copilot 或自定义智能体，请安装 [Flatpak、deb 或 AppImage 版本](/zh/docs/installation/linux/)。

## 智能体能看到什么

- 连接的**结构**：模式、表、视图、列、索引、外键和注释。
- **永远看不到数据**：它没有任何读取行的工具。
- **你的查询标签页**，仅在你授予访问权限时：它自己打开的标签页、你通过标签页菜单（**Allow AI agent access**）或在它请求时允许的标签页，以及当前标签页或你添加到聊天上下文中的标签页。
- **查询计划**（从下一版本起）：查询的估算计划，不含过滤条件和其他条件中的值。请参阅[询问 AI 代理](/zh/docs/query-plans/compare/)。
- 在 Antares 能够控制的范围内，**看不到其他任何内容**：智能体使用非 Antares 工具的所有请求都会被拒绝。内置的 Ollama 智能体只有 Antares 的工具，而 Claude 和 Copilot 启动时会关闭它们自带的工具（shell、文件、网络）。

密码和连接凭据永远不会发送给智能体。

### 隐藏表

有些表最好不要让智能体看到，例如用户、令牌或密码哈希。对智能体来说，隐藏的表并不存在，连结构也看不到。

- 在连接的 **AI** 标签页中，从 **Hidden tables** 中选择表：首次打开时会从数据库读取列表。将表从列表中移除即可重新显示。
- 连接打开时，在资源管理器中右键点击表，然后选择 **Hide from the AI agent**（或 **Show to the AI agent**）。

![连接的 AI 选项卡，已允许智能体](/images/docs/ai-connection.webp){width="1290" height="539"}

## 使用聊天

- 询问有关数据库的问题，或要求编写查询：智能体会将查询写入标记为 AI 标签页的查询标签页。
- 输入 `@` 可将模式、表或其他查询标签页添加到消息的上下文中，输入 `/` 可使用智能体的命令。
- 消息上方的标签显示将要发送的上下文：当前模式和当前查询标签页。移除某个标签即可将其排除。
- 如果智能体提供多个模型，可在消息框下方选择。
- 以前的聊天保存在聊天历史记录中，每个连接各有一份列表；可以在设置中关闭保存。

![与智能体的聊天，旁边是它编写的查询及其结果](/images/docs/ai-chat.webp){width="1920" height="1080"}

### 由谁运行 SQL

由你运行。当你运行智能体编写的 SQL 时，Antares 会先显示语句摘要。会破坏数据或结构的语句（`DROP`、`TRUNCATE`、不带 `WHERE` 的 `DELETE` 或 `UPDATE`）必须输入对象名称进行确认。

智能体想要更改内容时，会提交一项更改建议：它会在标签页中等待，直到你完成审核。

智能体拥有某个标签页的访问权限时，顶部的提示栏会显示这一状态；点击 **Revoke access** 可将标签页收回。如果智能体再次需要它，会向你请求，由你决定。

## 自定义智能体

任何支持 [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"}（ACP）的智能体都可以通过 **Add an agent → Custom agent** 添加：设置其命令、参数和环境变量即可。

Antares 无法阻止自定义智能体使用其自带的工具（shell、文件、网络）：仅在你信任其配置时使用。要求、风险和设置方法请参阅[自定义智能体](/zh/docs/ai-agents/custom/)。

## 隐私

- 消息、智能体读取的结构以及其上下文中标签页的 SQL 会发送给你选择的智能体，并受其服务商条款约束。使用 Ollama 时，任何数据都不会离开你的电脑。
- 智能体永远不会读取表的内容，但标签页的 SQL（例如 `WHERE` 中的值）以及表和列的注释中仍可能包含数据。数据库错误中引用的值（例如重复的电子邮件地址）会在智能体看到之前被遮蔽。
- 如果你为公司处理个人数据，请使用与你所在组织签有数据处理协议的服务商，或使用 Ollama 的本地模型。
- 保存的聊天保留在你的电脑上（最近 50 条）。设置中的 **Clear history** 可将其删除。
