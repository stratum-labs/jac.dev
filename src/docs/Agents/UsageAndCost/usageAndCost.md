# Usage and cost

Every turn of a run ends with what the run has spent so far: the tokens, and what its model turns and hosted tools cost. Show it as it climbs, log it, or bill your own customers for it.

## Record a run's usage

What a run has spent comes on each [`finished` event](/docs/streaming-events#the-finished-event), the one that closes every turn:

| Field | What it holds |
| --- | --- |
| `tokens` | Tokens spent so far, by kind, across every turn |
| `cost_usd` | What the run has cost so far, in US dollars: its tool calls, and the model's turns where your provider reports a cost in its usage; empty when nothing has reported one |
| `tool_names` | The tools the agent had |

Each one's totals stand in for the ones before it, so record the latest against the run, in place of the last. A run that stops partway, on an error or a dropped connection, has still recorded every turn it finished.

```python
async for event in run:
    if event.kind == "finished":
        await usage.save(run_id, user_id, event.tokens, event.cost_usd)
```
```typescript
for await (const event of run) {
  if (event.kind === "finished") {
    await usage.save(runId, userId, event.tokens, event.costUsd);
  }
}
```

> [!WARNING]
> Adding each event's totals to the last would count the early turns again. To know what one turn spent, take the totals before it from the totals after.

## Bill your customers

A run knows who it's for: pass its `user_id`, and record each run's latest totals against it. Charge what the run cost you, or price it your own way, once the run closes or as it goes.

## Your tools' costs

A tool you write can add to the totals: return `tokens` or `cost_usd` on its result, and the run counts them with the rest, in the `finished` event that closes its turn. A tool that calls a model of its own, or a paid API, reports what it spent this way.

```python
return ToolResult(
    content=summary,
    tokens={"input": 1200, "output": 300},
    cost_usd=0.004,
)
```
```typescript
return {
  content: summary,
  tokens: { input: 1200, output: 300 },
  costUsd: 0.004,
};
```
