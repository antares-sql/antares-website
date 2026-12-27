---
title: AI agents
fullTitle: AI agents in Antares SQL
author: Fabio Di Stasio
description: Use your own AI agent (a local model with Ollama, Claude or GitHub Copilot) to read the structure of your databases and write queries in Antares SQL. The agent never runs SQL.
head:
   title: AI agents | Antares SQL
---

Antares can work with an AI agent of your choice: it reads the structure of your database and writes SQL in query tabs. **The agent never runs a query**: you read what it wrote and decide whether to run it.

The feature is optional and experimental. It is available in the beta and nightly builds, and nothing is sent to an agent until you write a message.

## Choose an agent

Antares has no AI service of its own: you use an agent you already have, with its own account and limits.

| Agent | Runs on | Cost | Guide |
|---|---|---|---|
| **Ollama** (built-in) | your computer | free | [Local models with Ollama](/docs/ai-agents/ollama/) |
| **Claude** | Anthropic's cloud | your Claude subscription | [Claude](/docs/ai-agents/claude/) |
| **GitHub Copilot** | GitHub's cloud | your Copilot plan | [GitHub Copilot](/docs/ai-agents/copilot/) |

If your data must not leave your computer, use Ollama: the model runs locally and Antares talks to it directly.

## Turn it on

1. Open **Settings → AI agents** and switch on **Enable AI agents**.
2. Under **Add an agent**, pick one and press **Add**. Its guide explains what to install first.
3. Press **Test**: Antares starts the agent and checks that it can use the Antares tools.
4. Allow the agent on a connection: open the connection (while disconnected), go to the **AI** tab and switch on **Allow AI agent**.
5. Connect, then open the chat with the button in the title bar or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

![The AI agents settings, with Ollama and Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Every connection starts with the agent off: you choose where it can look.

## Flatpak and Snap

On Linux, Claude, GitHub Copilot and custom agents are programs installed on your system, outside the sandbox of the Flatpak and Snap versions of Antares. The built-in Ollama agent works in every version with no extra steps.

- **Flatpak**: Antares starts the agent on your system, but the Flatpak can do it only after you allow it. Run this once in a terminal, then restart Antares:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  With [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: select Antares SQL and add `org.freedesktop.Flatpak` under **Session Bus → Talks**. Without this permission, **Test** and the chat stop with "The agent command was not found".

  The permission lets Antares start any program on your system, not only the agent: add it only if you use Claude, Copilot or a custom agent. To remove it:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: its sandbox can't start programs installed on your system, so only the Ollama agent is available. To use Claude, Copilot or a custom agent, install the [Flatpak, deb or AppImage version](/docs/installation/linux/).

## What the agent can see

- **The structure** of the connection: schemas, tables, views, columns, indexes, foreign keys and comments.
- **Never the data**: it has no tool that reads rows.
- **Your query tabs**, only when you give it access: tabs it opened itself, tabs you allow from the tab menu (**Allow AI agent access**) or when it asks, and the active tab or tabs you add to the chat context.
- **Query plans**, from the next version: the estimated plan of a query, without the values of its filters and conditions. See [Ask the AI agent](/docs/query-plans/compare/#ask-the-ai-agent).
- **Nothing else**, as far as Antares can enforce it: it refuses every request of the agent to use a tool that is not one of its own. The built-in Ollama agent has only the Antares tools, and Claude and Copilot are started with their own tools (shell, files, web) turned off.

No password or connection credential is ever sent to the agent.

### Hide tables

Some tables are better left out, for example users, tokens or password hashes. A hidden table does not exist for the agent, not even its structure.

- In the connection's **AI** tab, pick tables from **Hidden tables**: the list is read from the database the first time you open it. Remove a table from the list to show it again.
- With the connection open, right-click a table in the explorer and choose **Hide from the AI agent** (or **Show to the AI agent**).

![The AI tab of a connection, with the agent allowed](/images/docs/ai-connection.webp){width="1290" height="539"}

## Using the chat

- Ask about the database, or ask for a query: the agent writes it in a query tab marked as an AI tab.
- Type `@` to add a schema, a table or another query tab to the context of your message, and `/` for the commands of the agent.
- The chips above the message show the context that is sent: the current schema and the active query tab. Remove a chip to leave it out.
- Choose the model under the message box, when the agent offers more than one.
- Previous chats are in the chat history, one list per connection; saving them can be turned off in the settings.

![The chat with the agent, next to the query it wrote and its results](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Who runs the SQL

You do. When you run SQL written by the agent, Antares first shows a summary of the statements. Statements that destroy data or structure (`DROP`, `TRUNCATE`, `DELETE` or `UPDATE` without `WHERE`) must be confirmed by typing the object name.

An agent that wants to change something uses a proposed change: it waits in a tab until you review it.

While the agent has access to a tab, a bar on top says so; **Revoke access** gives the tab back to you. If the agent needs it again, it asks, and you decide.

## Custom agents

Any agent that speaks the [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) can be added with **Add an agent → Custom agent**: set its command, arguments and environment variables.

Antares cannot stop a custom agent from using its own tools (shell, files, web): use one only if you trust its configuration. Requirements, risks and setup are in [Custom agents](/docs/ai-agents/custom/).

## Privacy

- The messages, the structure the agent reads and the SQL of the tabs in its context go to the agent you chose, under its provider's terms. With Ollama, nothing leaves your computer.
- The agent never reads the content of your tables, but data can still be found in the SQL of the tabs (e.g. values in a `WHERE`) and in table and column comments. Values quoted in database errors (e.g. a duplicate email) are masked before the agent sees them.
- If you work with personal data for a company, use a provider covered by a data processing agreement with your organization, or a local model with Ollama.
- Saved chats stay on your computer (the last 50). **Clear history** in the settings deletes them.
