# Pricing

The SDK is free, and so are the tools you write. Only hosted tools bill, per call, to your API key.

## What bills

{{pricing}}

## How a call bills

Each hosted tool call bills to the `JAC_API_KEY` the run reads, when the call returns. Your provider bills its own tokens to its own key, as it always does: JAC never sits between you and your provider.

## See what a run cost

Every turn of a run ends with a `finished` event that totals what the run has spent so far: the tokens, and `cost_usd` for its tool calls and, where your provider reports one, its model turns. See [Usage and cost](/docs/usage-and-cost).
