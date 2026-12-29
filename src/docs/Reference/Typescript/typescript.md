# TypeScript

The TypeScript package is a preview of the planned SDK: the same agents, tools, runs and events as Python, written the way TypeScript is.

> [!NOTE]
> The preview's shape may change before it ships. Python is the SDK to build on today.

## Install

```bash TypeScript for=typescript
bun add jac-ai openai
```

## Your first request

{{first-request}}

## From Python to TypeScript

Every name carries over; the differences are TypeScript's own.

| Python | TypeScript |
| --- | --- |
| `from jac import Agent` | `import { Agent } from "jac-ai"` |
| `from jac.tools import SearchWeb` | `import { SearchWeb } from "jac-ai/tools"` |
| `Agent(model=...)` | `new Agent({ model: ... })` |
| `Run(agent, client=..., messages=...)` | `new Run(agent, { client, messages })` |
| `async for event in run` | `for await (const event of run)` |
| `await Run.steer(run_id=..., content=...)` | `await Run.steer({ runId: ..., content: ... })` |
| Fields in snake case: `tool_call_id`, `cost_usd`, `max_iterations`, `timeout_s` | In camel case: `toolCallId`, `costUsd`, `maxIterations`, `timeoutS` |
| Lists and frozensets: `tools=[...]`, `executable=frozenset(...)` | Arrays: `tools: [...]` |
| `ToolResult(content=...)` | A plain object: `{ content: ... }` |
| `ToolLabels(running=..., done=...)` | A plain object: `{ running: ..., done: ... }` |

Event kinds keep their names: `text`, `thinking`, `tool_call`, `client_tool`, `tool_result` and `finished`.
