# Quickstart

Install JAC, set your provider's key, and make your first request. The SDK is free: only hosted tools bill, per call, to your API key.

## Step 1: Install the SDK

Install `jac-ai`, and the `openai` package it calls your provider with. Python imports JAC as `jac`.

{{install}}

## Step 2: Set your provider's key

JAC runs your agent on any provider with a `chat.completions` API, on your own key. The samples here use OpenRouter's, running Claude; to use another, see [Providers](/docs/providers). Export it in your shell, or add it to your project's `.env`:

```bash Shell
export OPENROUTER_API_KEY="sk-or-..."
```
```bash .env
OPENROUTER_API_KEY="sk-or-..."
```

Bun reads `.env` on its own; in Python, load it with `python-dotenv`.

## Step 3: Make your first request

A run takes the agent, any `chat.completions` client (in Python, an async one like `AsyncOpenAI`), and the messages so far, ending with the user's turn. Iterate it to print the reply as it streams: if you see five words, you're set up.

{{first-request}}

> [!NOTE]
> TypeScript is a preview of the planned package, and its shape may change before it ships.

## What's next

- [Tools](/docs/tools): give the agent tools, from hosted web search to your own code.
- [Your tools](/docs/your-tools): give the agent tools that run in your code, like a look-up in your database.
- [Client tools](/docs/client-tools): execute tools in your app from an agent anywhere, through the client tool bridge.
- [Streaming events](/docs/streaming-events): every event a run yields, and how to render each one.
- [Providers](/docs/providers): swap the provider your agent runs on.
- [Usage and cost](/docs/usage-and-cost): what every run spent, and billing your customers for it.
