# Errors

JAC raises only when you hand it something it can't run. Anything that goes wrong while a run is under way becomes a tool result the model reads, so the run carries on and still ends with an answer.

## Raised as you build

| Error | When |
| --- | --- |
| `ValueError: max_iterations must be at least 1` | An agent's `max_iterations` is below 1 |
| `ValueError: tool names must be unique` | Two of an agent's tools share a name |
| `ValueError: Tool requires exactly one of server or client` | A tool has both a function and a `ClientTool`, or neither |

## Raised as a run starts

| Error | When |
| --- | --- |
| `ValueError: messages must include the current user turn` | The messages don't end with a user turn |
| `ValueError: unknown message role ...` | A message's role isn't `system`, `user`, `assistant` or `tool` |
| `TypeError: a <role> message must be shaped as chat.completions writes one: ...` | A message is missing a field its role needs, or has one of the wrong shape: a tool message with no `tool_call_id`, say |
| `TypeError: object ... can't be used in 'await' expression` | The client is a sync one, like `OpenAI()`: pass `AsyncOpenAI()` |
| `DuplicateRunError` | Another run with the same `run_id` is still running |

## Handed to the model

These don't raise: the model gets them as the tool's result, and decides what to do next.

| Result | When |
| --- | --- |
| `Error: tool '<name>' failed.` | One of your tools raised, or a hosted tool [isn't installed](#when-a-hosted-tool-isn-t-installed); the error is logged on your server |
| `Error: client tool timed out.` | Your app didn't submit a client tool's result in time |
| `Error: …`, from your app | Your app sent an error back as a client tool's result: see [When the tool fails](/docs/client-tools#when-the-tool-fails) |
| `This tool is not available in the current mode.` | The model called a tool outside the agent's `executable` |
| `Error: JAC_API_KEY is missing or invalid.` | A hosted tool ran with no `JAC_API_KEY` set, or with a key JAC rejected; the error is logged on your server |
| `Error: this JAC API key can't call hosted tools.` | A hosted tool's key is valid but blocked, or out of credit; the error is logged on your server |
| `Error: web search failed for query: <query>` | `SearchWeb` couldn't run the search: see [When it can't search](/docs/search-web#when-it-can-t-search) |
| `Error: url must resolve to a public host.` | `FetchUrl` was given a private, local or non-HTTPS address |
| `Error: use watch_youtube for YouTube URLs, not fetch_url.` | `FetchUrl` was given a YouTube link |

### When a hosted tool isn't installed

In Python, `SearchWeb` and `WatchYoutube` each need a package that comes with an extra. Without it, the agent still builds and the run still starts. When the model calls the tool, it gets `Error: tool '<name>' failed.`, and your server's log has an `ImportError` that names the package and the command to install it:

```text Search
ImportError: Please install `exa-py` to use the search_web tool, you can use the `search` optional group — `pip install "jac-ai[search]"`
```
```text YouTube
ImportError: Please install `youtube-transcript-api` to use the watch_youtube tool, you can use the `youtube` optional group — `pip install "jac-ai[youtube]"`
```

Run the command, then restart your server. `FetchUrl` needs no extra.
