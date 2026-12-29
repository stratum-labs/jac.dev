# Streaming events

Iterate a run to read its events as they arrive. Each one has a `kind`, and the steps a person would see carry a `label` ready to show, so you render the run without parsing it.

## Event kinds

| `kind` | When it arrives | Fields you read |
| --- | --- | --- |
| `thinking` | The agent reasons before it acts | `content`, `label`, `status` |
| `tool_call` | The agent starts a tool call, and again as its arguments fill in | `tool_call_id`, `tool_name`, `arguments`, `label`, `detail`, `status` |
| `client_tool` | A client tool's arguments are complete, and it waits for your app | `run_id`, `tool_call_id`, `tool_name`, `arguments` |
| `tool_result` | A tool returns | `tool_call_id`, `tool_name`, `content`, `label`, `detail`, `status` |
| `text` | The agent writes its reply, a piece at a time | `content` |
| `finished` | A turn ends, and the last one ends the run | `messages`, `tokens`, `cost_usd`, `hit_max_iterations`, `tool_names` |

## A run, event by event

Here's what your app receives as an agent answers a question: it searches the web, reads a page, then writes its reply, one turn each. A turn opens with thinking when the model reasons, then its tool calls or its reply, and a `finished` event closes it. Each event is a plain object, and in TypeScript its fields are camel case.

Here are the first turn and the last, with one `text` standing in for the reply's many:

```json Events
{"content": "The user wants what changed in asyncio in 3.13.", "label": "Thinking", "status": "running", "kind": "thinking"}
{"content": "", "label": "Thought", "status": "done", "kind": "thinking"}
{"tool_call_id": "call_01", "tool_name": "search_web", "arguments": {"query": "asyncio 3.13 changes"}, "label": "Searching the web", "detail": "asyncio 3.13 changes", "status": "running", "kind": "tool_call"}
{"tool_call_id": "call_01", "tool_name": "search_web", "content": "1. What's New In Python 3.13 (docs.python.org) …", "label": "Searched web", "detail": "asyncio 3.13 changes", "status": "done", "kind": "tool_result"}
{"tool_names": ["search_web", "fetch_url"], "tokens": {"input": 1270, "output": 64}, "messages": […], "cost_usd": 0.0012, "hit_max_iterations": false, "kind": "finished"}
{"content": "Here's what changed in asyncio in Python 3.13: …", "kind": "text"}
{"tool_names": ["search_web", "fetch_url"], "tokens": {"input": 4810, "output": 412}, "messages": […], "cost_usd": 0.0061, "hit_max_iterations": false, "kind": "finished"}
```

## How a tool call streams

The model writes a tool call a piece at a time, and the run yields a `tool_call` each time it grows. Its `arguments` are what's been parsed so far, and the last value may be cut off: fine to show as they fill in, not to act on. A client tool's complete arguments come on its `client_tool` event.

Here's how `str_replace`, the editing tool from [Client tools](/docs/client-tools#define-one), arrives:

```json Events
{"tool_call_id": "call_07", "tool_name": "str_replace", "arguments": {"path": "app.t"}, "label": "Editing", "detail": "app.t", "status": "running", "kind": "tool_call"}
{"tool_call_id": "call_07", "tool_name": "str_replace", "arguments": {"path": "app.tsx", "old": "Hel"}, "label": "Editing", "detail": "app.tsx", "status": "running", "kind": "tool_call"}
{"tool_call_id": "call_07", "tool_name": "str_replace", "arguments": {"path": "app.tsx", "old": "Hello", "new": "Hi"}, "label": "Editing", "detail": "app.tsx", "status": "running", "kind": "tool_call"}
{"run_id": "msg_5f1a", "tool_call_id": "call_07", "tool_name": "str_replace", "arguments": {"path": "app.tsx", "old": "Hello", "new": "Hi"}, "kind": "client_tool"}
```

Some providers, like xAI, send a call whole: it arrives as one `tool_call`, its arguments already complete.

## Send events to your app

A run lives in a single process, from its first event to its last. Read it in the request that started it, and send each event on to your app as it arrives, over server-sent events, a websocket or whatever your app talks to your server with. An event is a plain object, so it serializes as it is:

```python
from dataclasses import asdict

from jac import Run


async def handle(request, connection):
    run = Run(agent, client=client, messages=request.messages)
    async for event in run:
        await connection.send(asdict(event))
    await connection.close()  # the run ended on its last finished
```
```typescript
import { Run } from "jac-ai";

async function handle(request, connection) {
  const run = new Run(agent, { client, messages: request.messages });
  for await (const event of run) {
    await connection.send(event);
  }
  await connection.close(); // the run ended on its last finished
}
```

Nothing closes the stream: it ends after the last `finished` event, when the run does. Your app picks each event apart by `kind`, as in [Render each step](#render-each-step).

The connection stays open for as long as the run does, and a run can be quiet for minutes: a reasoning model thinking before it writes, or a [client tool](/docs/client-tools) waiting on the user. Leave room for that end to end:

- Your client's `timeout`, for a model that thinks for longer than its default allows.
- Your host's limit on how long a request may run, if you serve from serverless functions.
- Any proxy between the run and your app, which must pass the stream on as it comes rather than buffer it, and keep it open while it's quiet.

## Render each step

`thinking`, `tool_call` and `tool_result` events are the steps of a run. Show each one's `label`, and its `detail` beside it: what the step is on, such as the query a search ran or the page a fetch read. `status` is `running` while a step works and `done` once it has.

A tool's step updates in place. Keep it under its `tool_call_id`, and let each event with that id replace it: the running step arrives again each time its detail fills in, and the done step takes its place once the tool returns.

```python
steps = {}  # by tool_call_id, in the order they started

async for event in run:
    if event.kind == "text":
        reply += event.content
    elif event.kind == "thinking":
        if event.status == "running":
            thought += event.content
        show_thinking(event.label, thought)
    elif event.kind in {"tool_call", "tool_result"}:
        step = (event.label, event.detail, event.status)
        steps[event.tool_call_id] = step
        show_steps(steps.values())
```
```typescript
// by toolCallId, in the order they started
const steps = new Map<string, Step>();

for await (const event of run) {
  if (event.kind === "text") {
    reply += event.content;
  } else if (event.kind === "thinking") {
    if (event.status === "running") thought += event.content;
    showThinking(event.label, thought);
  } else if (event.kind === "tool_call" || event.kind === "tool_result") {
    steps.set(event.toolCallId, {
      label: event.label,
      detail: event.detail,
      status: event.status,
    });
    showSteps([...steps.values()]);
  }
}
```

How a step's detail fills in, from the model writing the call to the tool returning, is in [UI labels](/docs/ui-labels#how-a-detail-fills-in).

### Thinking

Thinking events come only from providers that stream the model's reasoning as text, like xAI, DeepSeek and OpenRouter. OpenAI's `chat.completions` keeps it to itself, so a run there yields none, though its models still reason, and bill for it, when you set `effort`.

Add up thinking `content` only while `status` is `running`. A later `thinking` event with `status` `done` turns the label from Thinking to Thought, and carries no more tokens.

## Client tools

When the agent calls a client tool, the run yields a `client_tool` event and waits for your app to send back a result, before the tool's timeout: 240 seconds unless the tool sets another. Your server submits it with `Run.submit`, by the event's `run_id` and `tool_call_id`: see [Answer it](/docs/client-tools#answer-it). The step's running and done labels still come from its `tool_call` and `tool_result` events.

## The finished event

It closes every turn, and the last one closes the run. Each carries the whole run so far, so keep the latest in place of the one before:

| Field | What it is |
| --- | --- |
| `messages` | The transcript, after the system prompt: pass it back with the next user turn to carry the conversation on |
| `tokens`, `cost_usd` | What the run has spent; `cost_usd` is empty when nothing has billed |
| `tool_names` | The tools the agent had |
| `hit_max_iterations` | True when the agent reached its `max_iterations`, so its last turn ran with tools off, unless `max_iterations=1`, whose one turn keeps its tools |

```python
async for event in run:
    if event.kind == "finished":
        # each replaces the last turn's
        await turn.record(
            conversation_id,  # your table's id
            run_id,
            history=event.messages,
            tokens=event.tokens,
            cost_usd=event.cost_usd,
            tools=event.tool_names,
        )
```
```typescript
for await (const event of run) {
  if (event.kind === "finished") {
    // each replaces the last turn's
    await turn.record(conversationId, runId, {
      history: event.messages,
      tokens: event.tokens,
      costUsd: event.costUsd,
      tools: event.toolNames,
    });
  }
}
```

### When the run ends

The run ends after its last `finished` event: iterating it just stops, with no closing event of its own. That event's `messages` hold the whole conversation, so keep them rather than rebuild the reply from `text` events.

A reply doesn't always end the run: when you [steer it](/docs/runs#steer-a-live-run), another turn follows. Your message has no event of its own, and arrives in the `messages` of the `finished` event that closes the turn you sent it in.

If the provider fails partway, with a dropped connection or a rate limit, every turn that finished is in the last `messages` you kept: iterating the run raises your client's error, and the run ends there.
