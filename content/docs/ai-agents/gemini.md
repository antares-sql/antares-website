---
title: Gemini CLI
fullTitle: Gemini CLI as AI agent in Antares SQL
author: Fabio Di Stasio
description: Use Gemini CLI as AI agent in Antares SQL, with your Google account. Installation and login.
head:
   title: Gemini CLI | Antares SQL
---

Antares uses [Gemini CLI](https://github.com/google-gemini/gemini-cli){:target="_blank"} as agent, with your own Google account. See [AI agents](/docs/ai-agents/) for what the agent can and cannot do.

## 1. Install

You need [Node.js](https://nodejs.org){:target="_blank"} 22 or later. In a terminal:

```bash
npm i -g @google/gemini-cli
```

## 2. Log in

```bash
gemini
```

Choose how to log in (Google account or API key) and follow the instructions, then close the terminal. Antares never sees your credentials.

## 3. Add it in Antares

1. Open **Settings → AI agents** and switch on **Enable AI agents**.
2. Under **Add an agent**, choose **Gemini CLI** and press **Add**.
3. Press **Test**: if the command is not found, set its full path in **Edit → Executable path**.

Then allow the agent on a connection (connection **AI** tab → **Allow AI agent**), connect and open the chat with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

## Its own tools

Antares refuses every request of Gemini CLI to use one of its own tools (shell, files, web), but it cannot yet start it with those tools turned off, as it does for Claude and Copilot. If that matters for your data, prefer one of those agents or a local model with [Ollama](/docs/ai-agents/ollama/).

## Costs

Antares is free and has no AI costs of its own: Gemini CLI uses the limits of your Google account or API key, according to Google's current terms.

## Troubleshooting

| Problem | What to do |
|---|---|
| "The agent command was not found" | Install it as above, or set the full path of `gemini` in **Executable path**. |
| "The agent needs you to log in" | Run `gemini` in a terminal and log in. |
