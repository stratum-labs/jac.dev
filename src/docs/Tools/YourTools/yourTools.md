# Your tools

A tool you write is an async function: pass it as `server`, and the run calls it when the model asks, so the agent can reach anything your server can.

## How a call runs

The model asks for your tool by name. The run streams a `tool_call` event for your UI as the model writes the call, calls the tool's `server` in your code once its arguments are complete, streams a `tool_result` event, and hands the result back to the model.

{{flow:your-tools}}

## Write a tool

A tool's `server` is an async function of the tool's arguments and the run's context. It returns a `ToolResult`, whose `content` is what the model reads.

```python
from jac import RunContext, Tool, ToolLabels, ToolResult


async def look_up_order(arguments: dict, ctx: RunContext) -> ToolResult:
    order = await orders.find(arguments["order_id"], owner=ctx.user_id)
    return ToolResult(content=order.summary())


look_up = Tool(
    name="look_up_order",
    description="Look up one of the user's orders by its id.",
    parameters={
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
    },
    server=look_up_order,
    labels=ToolLabels(
        running="Looking up order",
        done="Looked up order",
        detail="order_id",
    ),
)
```
```typescript
import { Tool } from "jac-ai";

const lookUp = new Tool({
  name: "look_up_order",
  description: "Look up one of the user's orders by its id.",
  parameters: {
    type: "object",
    properties: { order_id: { type: "string" } },
    required: ["order_id"],
  },
  server: async (args, ctx) => {
    const order = await orders.find(args.order_id, { owner: ctx.userId });
    return { content: order.summary() };
  },
  labels: {
    running: "Looking up order",
    done: "Looked up order",
    detail: "order_id",
  },
});
```

A tool has exactly one of `server` or `client`: one with both, or neither, raises `ValueError`.

Optionally, a tool's `server` can read the run's context, as `look_up_order` reads `ctx.user_id` to look up only that user's orders. It's what [client tools](/docs/client-tools#answer-it) match results by; a tool of yours needs it only to act for the user. Pass it when you start the run, from your app's auth: `Run(..., user_id=request.user.id)`.

## What a tool returns

| Field | What it's for |
| --- | --- |
| `content` | What the model reads, as text |
| `detail` | What the done step shows, in place of the argument: see [UI labels](/docs/ui-labels) |
| `tokens` | Tokens the tool spent, by kind, added to the run's totals |
| `cost_usd` | What the call cost, in US dollars, added to the run's totals |

## Describe it well

The model decides when to call a tool from its name and description, and how from its schema. Say what it does and when to use it, describe each argument, and mark the ones it needs as `required`.
