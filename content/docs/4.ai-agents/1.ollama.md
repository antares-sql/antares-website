---
title: Local models with Ollama
fullTitle: AI agent with local models (Ollama)
author: Fabio Di Stasio
description: Use a local AI model with Ollama in Antares SQL. Free, private, nothing leaves your computer.
head:
   title: Local models with Ollama | Antares SQL
---

[Ollama](https://ollama.com){:target="_blank"} runs AI models on your computer. Antares has a built-in agent that talks to Ollama directly: it is free, needs no account, and your messages and database structure never leave your computer.

The model can only use the Antares tools: no shell, no files. Like every agent in Antares, it reads the structure and writes SQL in tabs, and you decide what runs. See [AI agents](/docs/ai-agents/) for the general rules.

## 1. Install Ollama and a model

1. Download and install Ollama from [ollama.com/download](https://ollama.com/download){:target="_blank"}. It starts a local server on `http://127.0.0.1:11434`.
2. Download a model **with tool support** from a terminal:

   ```bash
   ollama pull qwen3:8b
   ```

Antares needs models that can call tools: it lists only those. Good choices:

| Model | Download | Notes |
|---|---|---|
| `qwen3:8b` | about 5 GB | Good balance, reasons before answering |
| `llama3.1:8b` | about 5 GB | Answers quickly |
| `qwen3:14b` | about 9 GB | Better answers, needs more memory |

Models with tool support are marked with *tools* in the [Ollama library](https://ollama.com/search?c=tools){:target="_blank"}. A model runs best when it fits in the memory of your graphics card; on the processor alone, expect slow answers.

## 2. Add the agent in Antares

1. Open **Settings → AI agents** and switch on **Enable AI agents**.
2. Under **Add an agent**, choose **Ollama (built-in, local models)** and press **Add**.
3. Leave the **Ollama address** as it is, unless Ollama runs on another computer.
4. Choose the **Model** and save. If the list is empty, Ollama is not running or no model with tool support is installed: press the reload button after installing one.
5. Press **Test** to check that everything works.

Then allow the agent on a connection (connection **AI** tab → **Allow AI agent**), connect and open the chat with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

## Tips

- **Change model from the chat**: the selector under the message box switches it from the next message, in the same conversation.
- **Small models make mistakes**: check the SQL they write. Ask one thing at a time and mention the tables you mean with `@`.
- **The first answer is slower**: Ollama loads the model into memory, then keeps it there for a few minutes.

## Troubleshooting

| Problem | What to do |
|---|---|
| The model list is empty | Check that Ollama is running (`ollama list` in a terminal) and that you installed a model with tool support. |
| "This model cannot use tools" | Choose another model, e.g. `qwen3` or `llama3.1`. |
| Answers are very slow | Use a smaller model, or close other programs that use the graphics card. |
| Ollama runs on another computer | Set its address, e.g. `http://192.168.1.10:11434`, and start Ollama there with `OLLAMA_HOST=0.0.0.0`. The connection is not encrypted: use it only on a network you trust. |
