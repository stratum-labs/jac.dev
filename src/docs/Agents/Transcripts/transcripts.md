# Transcripts

A run hands you the turns it has added at the end of every turn. Keep the conversation where you like, carry the conversation on, or hand it to another agent or provider mid-way: JAC holds no session of its own.

## What a transcript is

A run is stateless. You pass the conversation in as `messages`, and every `finished` event hands back what the run has added to it so far. Between runs the conversation is yours: a row in your database, under your own id for the conversation.

| | What it means for you |
| --- | --- |
| **Caching** | The transcript only grows at the end, so each request opens as the last one did, and a provider that caches prompts reads the earlier turns at its cached price |
| **Durability** | You hold it after every turn: a crash, a deploy or a dropped connection costs at most the turn under way |
| **Scaling** | Nothing lives in a process, so any server, or a serverless function, can run the next turn |
| **Your data** | It's kept with the rest of your app's data, under your own retention rules, and JAC keeps no copy |
| **Control** | Trim, redact or summarize it before the next run, or start two runs from it to retry a turn; an edit starts the cache over from where it changes |
| **Portability** | It's plain `chat.completions` messages, so the next turn can run on [another agent, model or provider](#change-agents-mid-conversation) |

## Keep the transcript

Each [`finished` event](/docs/streaming-events#the-finished-event) carries, as `messages`, the turns the run has added so far: the agent's replies and tool calls, and each tool's result, as `chat.completions` messages. It doesn't repeat the messages you passed in, so an event stays the size of the run, however long the conversation. Save the messages you passed in followed by the latest event's, in place of the last save and under your own id for the conversation, so a run that stops partway still keeps every turn it finished. To carry the conversation on, load it and add the user's new turn:

```python
history = [*await store.load(conversation_id), {"role": "user", "content": question}]
run = Run(agent, client=client, messages=history)

async for event in run:
    if event.kind == "finished":
        await store.save(conversation_id, [*history, *event.messages])
```
```typescript
const history = [...(await store.load(conversationId)), { role: "user", content: question }];
const run = new Run(agent, { client, messages: history });

for await (const event of run) {
  if (event.kind === "finished") {
    await store.save(conversationId, [...history, ...event.messages]);
  }
}
```

## Change agents mid-conversation

A transcript holds the conversation, not the agent that wrote it. Run the next turn with another agent, on another model or another provider, and it picks up where the last left off, with every turn, tool call and result before it in view.

Here one conversation runs on two agents and two providers: a greeter on Anthropic answers first, and an etymologist on OpenAI takes the next turn. The only change between the turns is the agent and client passed to `turn`; the transcript is plain `chat.completions` messages, so the other provider reads it as well.

```python handoff.py
import asyncio
import os

from openai import OpenAI
from jac import Agent, Run

anthropic = OpenAI(
    base_url="https://api.anthropic.com/v1/",
    api_key=os.environ["ANTHROPIC_API_KEY"],
)
openai = OpenAI(api_key=os.environ["OPENAI_API_KEY"])

greeter = Agent(
    instructions="You are a helpful assistant.",
    model="claude-opus-5-5",
)
expert = Agent(
    instructions="You are an etymologist. Answer in depth.",
    model="gpt-5",
)


async def turn(
    agent: Agent,
    client: OpenAI,
    history: list,
    question: str,
) -> list:
    messages = [*history, {"role": "user", "content": question}]
    run = Run(agent, client=client, messages=messages)
    saved = messages
    async for event in run:
        if event.kind == "text":
            print(event.content, end="")
        elif event.kind == "finished":
            saved = [*messages, *event.messages]
    print()
    return saved


async def main() -> None:
    history = await turn(greeter, anthropic, [], "Say hello in French.")
    history = await turn(expert, openai, history, "Where's it from?")


asyncio.run(main())
```
```typescript handoff.ts
import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { Agent, Run } from "jac-ai";

const anthropic = new OpenAI({
  baseURL: "https://api.anthropic.com/v1/",
  apiKey: process.env.ANTHROPIC_API_KEY,
});
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const greeter = new Agent({
  instructions: "You are a helpful assistant.",
  model: "claude-opus-5-5",
});
const expert = new Agent({
  instructions: "You are an etymologist. Answer in depth.",
  model: "gpt-5",
});

async function turn(
  agent: Agent,
  client: OpenAI,
  history: ChatCompletionMessageParam[],
  question: string,
): Promise<ChatCompletionMessageParam[]> {
  const messages: ChatCompletionMessageParam[] = [...history, { role: "user", content: question }];
  const run = new Run(agent, { client, messages });
  let saved = messages;
  for await (const event of run) {
    if (event.kind === "text") process.stdout.write(event.content);
    else if (event.kind === "finished") saved = [...messages, ...event.messages];
  }
  console.log();
  return saved;
}

let history = await turn(greeter, anthropic, [], "Say hello in French.");
history = await turn(expert, openai, history, "Where's it from?");
```

Set `ANTHROPIC_API_KEY` and `OPENAI_API_KEY`, then run it:

```bash python for=python
python handoff.py
```
```bash bun for=typescript
bun handoff.ts
```

Use it to:

- Switch modes: plan with an agent that can only read, then build with one that can edit.
- Start on a fast, cheap model, and hand the hard questions to a stronger one.
- Pass the conversation to a specialist, like support handing over to billing.

### What carries over

| Carries over | Comes from the new agent |
| --- | --- |
| Every user turn and reply | Its `instructions`, which open the run: a transcript holds no system prompt |
| Every tool call and its result, as history | The tools it may call now, and which may run |
| Images, files and other parts, as they were sent | Its `model`, `effort` and `max_iterations` |

> [!WARNING]
> Switching to another model or provider starts the prompt cache over. Providers cache the start of each request for one model, so the first turn on the new one reads the whole transcript at the full input price, and a long conversation costs the most to move. New `instructions` or tools do the same on one model, since they open every request.

To change what an agent may do and keep the cache, keep its model, instructions and tools the same, and narrow which tools may run with [`executable`](/docs/agents#tools-the-model-sees-but-can-t-run), or steer it with `turn_suffix`, which joins the last user message rather than the start of the request.
