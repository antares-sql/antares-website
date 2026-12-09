---
title: Claude
fullTitle: Claude as AI agent in Antares SQL
author: Fabio Di Stasio
description: Use Claude as AI agent in Antares SQL, with your Claude subscription. Installation, login and costs.
head:
   title: Claude | Antares SQL
---

Antares uses Claude through the Claude agent for the [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"}, with your own Claude account. See [AI agents](/docs/ai-agents/) for what the agent can and cannot do.

## 1. Install

You need [Node.js](https://nodejs.org){:target="_blank"} 22 or later. In a terminal:

```bash
npm i -g @agentclientprotocol/claude-agent-acp
```

## 2. Log in

Claude uses the login of [Claude Code](https://code.claude.com/docs){:target="_blank"}. If you have never used it, install it and log in once:

```bash
claude
```

Follow the instructions in the terminal, then close it. Antares never sees your credentials.

## 3. Add it in Antares

1. Open **Settings → AI agents** and switch on **Enable AI agents**.
2. Under **Add an agent**, choose **Claude** and press **Add**.
3. Press **Test**: if the command is not found, set its full path in **Edit → Executable path**.

Then allow the agent on a connection (connection **AI** tab → **Allow AI agent**), connect and open the chat with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

## What Antares turns off

Antares starts Claude without its built-in tools (shell, files, web), without your Claude Code settings and permission rules, and without other MCP servers or the connectors of your claude.ai account. Claude can only use the Antares tools.

## Costs

Antares is free and has no AI costs of its own: Claude uses the limits of your Claude subscription, like Claude Code does. You can see the usage on claude.ai in **Settings → Usage**, or with `/usage` in Claude Code.

If the `ANTHROPIC_API_KEY` environment variable is set, Claude uses that API key instead and the usage is billed on your API account.

The terms of the providers change often: check them on the Anthropic website.

## Troubleshooting

| Problem | What to do |
|---|---|
| "The agent command was not found" | Install it as above, or set the full path of `claude-agent-acp` in **Executable path**. |
| "The agent needs you to log in" | Run `claude` in a terminal and log in. |
| The model selector is missing | The models come from Claude: they appear after the first message. |
