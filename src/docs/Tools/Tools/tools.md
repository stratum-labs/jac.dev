# Tools

Tools are what an agent does beyond writing: look something up, read a page, edit a file. A tool is a name, a description, and a JSON Schema for its arguments; where it runs is up to you.

## Three kinds

| Kind | Where it runs | Use it for |
| --- | --- | --- |
| [Your tools](/docs/your-tools) | In your code, beside the run | Your database, your APIs, anything your server can reach |
| [Client tools](/docs/client-tools) | In your app: a browser, an editor, a desktop app | What only the user's machine can do, like editing an open file |
| Hosted tools | On JAC, billed per call to your key | [Search Web](/docs/search-web), [Fetch URL](/docs/fetch-url), [Watch YouTube](/docs/watch-youtube) |

## How a call runs

1. The model asks for a tool, by name, with its arguments.
2. The run streams a `tool_call` event as the model writes the call, labelled for your UI, its detail filling in.
3. Once the arguments are complete, the tool runs: in your code, in your app, or on JAC.
4. The run streams a `tool_result` event, and hands the result back to the model.
5. The model calls another tool or answers.

A model may call several tools in one turn; each streams its own call and result.

## Give an agent tools

List the tools on the agent, and the model may call any of them. Hosted tools bill to a JAC key, so here they take four steps from your [first request](/docs/quickstart#step-3-make-your-first-request).

### Step 1: Create a JAC key

Sign in to the [dashboard](/dashboard/keys) and create a key. Each hosted tool call bills to it, when the call returns.

### Step 2: Set it beside your provider's key

```bash Shell
export JAC_API_KEY="jac_..."
```
```bash .env
JAC_API_KEY="jac_..."
```

The run reads it for you: you never pass it to a tool.

### Step 3: Install the hosted tools

In Python, install the packages `SearchWeb` and `WatchYoutube` run on, as the `search` and `youtube` extras. `FetchUrl` needs neither:

{{install:hosted-tools}}

### Step 4: Add tools to your agent

Import the hosted tools and list them in the agent's `tools`, and each tool call and its result now stream too, labelled for your UI. Here's the whole file, ready to run:

{{quickstart:file}}

It prints each tool's label and detail once it returns, then the reply:

```text Output
Searched web asyncio 3.13 changes
Fetched page docs.python.org/3.13/whatsnew
Here's what changed in asyncio in Python 3.13: …
```

## Use them together

One agent can hold all three kinds. The model doesn't know where a tool runs: it sees each one's name, description and arguments, and the run sends every call to the right place.

```python
agent = Agent(
    instructions="Help the user with their orders and their store's docs.",
    model="anthropic/claude-opus-5.5",
    tools=[SearchWeb(), look_up, str_replace],
)
```
```typescript
const agent = new Agent({
  instructions: "Help the user with their orders and their store's docs.",
  model: "anthropic/claude-opus-5.5",
  tools: [new SearchWeb(), lookUp, strReplace],
});
```

Here `look_up` is the order look-up from [Your tools](/docs/your-tools#write-a-tool), and `str_replace` the editor tool from [Client tools](/docs/client-tools#define-one).

## What it costs

Only hosted tools bill: each call to your JAC key, when it returns. Your tools and client tools run on your side and cost nothing on JAC, and your provider bills its tokens to its own key, as always.

{{hosted-tools}}

See [Pricing](/docs/pricing) for what a call includes.

## When a tool fails

A tool that raises doesn't end the run. The model gets `Error: tool '<name>' failed.` as the tool's result, and carries on: often it tries again, or answers without it. The error is logged on your server with the run's user. A hosted tool that [isn't installed](/docs/errors#when-a-hosted-tool-isn-t-installed) fails the same way, and the log says what to install.

## What's next

- [Your tools](/docs/your-tools): write a tool that runs in your code.
- [Client tools](/docs/client-tools): execute tools in your app from an agent anywhere, through the client tool bridge.
- [Search Web](/docs/search-web), [Fetch URL](/docs/fetch-url) and [Watch YouTube](/docs/watch-youtube): each hosted tool's options and output.
- [Streaming events](/docs/streaming-events): every event a run yields, and how to render each one.
