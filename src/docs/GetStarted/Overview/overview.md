# Overview

JAC is a lightweight agent SDK that lets you plug in any provider. Stream UI-ready steps, call hosted tools with one key, and see what every run cost.

## Your first request

An agent with no tools, run with any `chat.completions` client (an async one in Python), its reply printed as it streams. It needs only your provider's key.

{{first-request}}

## Hosted tools

Tools every agent needs, run by JAC and billed per call to your API key. Add one to an agent's tools and it's ready.

{{hosted-tools}}

## How a run works

1. You define an **agent**: its instructions, the model it runs on, and its tools.
2. You start a **run** with the agent, a `chat.completions` client for the provider of your choice (an async one in Python), and the conversation so far.
3. The run streams **events** as the agent works: its reply, its thinking, and every tool call and result, each with a label ready for your UI.
4. Your own tools run in your code. **Client tools** run in your app, and **hosted tools** run on JAC, billed per call to your API key.
5. Every turn ends with a **finished** event: the transcript so far, the tokens spent, and what the run has cost. The last one ends the run.

## Start here

- [Quickstart](/docs/quickstart): install JAC and make your first request.
- [Providers](/docs/providers): run on any provider that serves `chat.completions`.
- [Agents](/docs/agents) and [Runs](/docs/runs): what an agent is, and how a run puts it to work.
- [Streaming events](/docs/streaming-events): every event a run yields, and the fields you read from each.
- [Transcripts](/docs/transcripts): keep a conversation, and hand it to another agent or provider mid-way.
- [Tools](/docs/tools): your own tools, client tools, and hosted tools.
- [Python reference](/docs/python-reference): every name the SDK exports.
