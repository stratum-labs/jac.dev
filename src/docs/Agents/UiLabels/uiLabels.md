# UI labels

Every step a run streams carries the words to show for it: a label while it works, another once it's done, and a detail saying what it's on. You render them as they come, with no prompt tricks and no parsing.

## A tool's labels

Give a tool `labels`: its `running` and `done` words, and the argument its `detail` is read from.

```python
from jac import ToolLabels

labels = ToolLabels(running="Editing", done="Edited", detail="path")
```
```typescript
const labels = { running: "Editing", done: "Edited", detail: "path" };
```

On the [client tool](/docs/client-tools#define-one) `str_replace`, a call to `str_replace(path="app/page.tsx", ...)` then streams as **Editing** `app/page.tsx`, and **Edited** `app/page.tsx` once it returns. A tool without labels shows its name.

## What each event carries

| Event | `label` | `detail` | `status` |
| --- | --- | --- | --- |
| `thinking` | Thinking, then Thought | Empty | `running`, then `done` |
| `tool_call` | The tool's `running` words | What it's on, filling in as the model writes it | `running` |
| `tool_result` | The tool's `done` words | What it was on | `done` |

## Thinking

Thinking shows **Thinking** while the model reasons and **Thought** once it's done. Set the agent's `thinking` to word it your way:

```python
from jac import Agent, ThinkingLabels

agent = Agent(
    instructions="You are a research agent.",
    model="anthropic/claude-opus-5.5",
    thinking=ThinkingLabels(running="Researching", done="Researched"),
)
```
```typescript
const agent = new Agent({
  instructions: "You are a research agent.",
  model: "anthropic/claude-opus-5.5",
  thinking: { running: "Researching", done: "Researched" },
});
```

## How a detail fills in

A step's detail can change while it's on screen. It's set at three points in a call, each time on the step with the same `tool_call_id`, so a UI that [updates steps in place](/docs/streaming-events#render-each-step) shows each one as it comes.

| When | What sets it | For example |
| --- | --- | --- |
| As the model writes the call | The argument the tool's `detail` names, read as it streams | A search's query, as the model types it |
| While the tool runs | A lookup a hosted tool starts from its arguments | `WatchYoutube` swaps `youtube.com (id)` for the video's title |
| When the tool returns | The `detail` on the result the tool returns | How many results a search found |

### As the model writes the call

Every tool gets this from its labels alone. The model writes a call's arguments a piece at a time, and the run reads the `detail` argument as it grows, so `str_replace` shows **Editing** `app/page.tsx` as soon as the model has written the path, while it's still writing the new text.

### While the tool runs

A hosted tool can look something up to say better what it's on. `WatchYoutube` looks up the video's title as soon as the model has written the link, and its running step arrives again with the title. A lookup that ends after the tool has returned is dropped, so the done step always wins.

### When the tool returns

A tool can say what it did once it has: set `detail` on the result it returns, and the done step shows that in place of the argument.

```python
return ToolResult(content=found, detail=f"{count} results")
```
```typescript
return { content: found, detail: `${count} results` };
```

## Hosted tools' labels

| Tool | Running | Done | Detail |
| --- | --- | --- | --- |
| `SearchWeb()` | Searching the web | Searched web | The query |
| `FetchUrl()` | Fetching page | Fetched page | The page's host and path |
| `WatchYoutube()` | Watching | Watched | `youtube.com (id)`, then the video's title |
