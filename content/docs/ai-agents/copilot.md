---
title: GitHub Copilot
fullTitle: GitHub Copilot as AI agent in Antares SQL
author: Fabio Di Stasio
description: Use GitHub Copilot as AI agent in Antares SQL, with your Copilot plan. Installation, login and costs.
head:
   title: GitHub Copilot | Antares SQL
---

Antares uses [GitHub Copilot CLI](https://github.com/features/copilot/cli){:target="_blank"} as agent, with your own GitHub account and Copilot plan. See [AI agents](/docs/ai-agents/) for what the agent can and cannot do.

## 1. Install

You need [Node.js](https://nodejs.org){:target="_blank"} 22 or later. In a terminal:

```bash
npm i -g @github/copilot
```

## 2. Log in

```bash
copilot
```

Type `/login` and follow the instructions, then close the terminal. Antares never sees your credentials.

## 3. Add it in Antares

1. Open **Settings → AI agents** and switch on **Enable AI agents**.
2. Under **Add an agent**, choose **GitHub Copilot** and press **Add**.
3. Press **Test**: if the command is not found, set its full path in **Edit → Executable path**.

Then allow the agent on a connection (connection **AI** tab → **Allow AI agent**), connect and open the chat with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

## What Antares turns off

Antares starts Copilot with only the Antares tools available: shell and file writes are denied, the built-in GitHub MCP server, the custom instructions of your repositories and the access to the temporary folder are off.

You can add **Extra arguments** (for example `--model`), but the ones that would give tools back to the agent (`--allow-all-tools`, `--available-tools`, `--add-dir`, …) are ignored: the agent form lists them.

## Costs

Antares is free and has no AI costs of its own: Copilot uses the requests of your Copilot plan, according to GitHub's current billing. You can see your usage in the Copilot settings of your GitHub account.

## Troubleshooting

| Problem | What to do |
|---|---|
| "The agent command was not found" | Install it as above, or set the full path of `copilot` in **Executable path**. |
| "The agent needs you to log in" | Run `copilot` in a terminal and type `/login`. |
