# Runs

A run is one go of an agent at a conversation: it takes the agent, a client for your provider, and the messages so far, and streams events until the agent has answered.

## Start a run

{{start-run}}

## What a run takes

| Argument | What it is |
| --- | --- |
| `agent` | The agent to run |
| `client` | Any async `chat.completions` client: see [Providers](/docs/providers) |
| `messages` | The conversation so far, ending with a user turn |
| `run_id` | An id for the run, unique while it runs; one is made when you leave it out |
| `user_id` | Who the run is for: a client tool's result, or a message that [steers the run](#steer-a-live-run), is taken only for them, and you record the run's usage against them |

## Messages

`messages` is the conversation so far, as `chat.completions` messages, and it must end with the user turn the agent answers. Roles are `system`, `user`, `assistant` and `tool`; content is a string or a list of parts. A run raises `ValueError` before it starts if the messages don't end with a user turn, or carry a role it doesn't know, and `TypeError` if a message isn't shaped as `chat.completions` writes one, like a tool message with no `tool_call_id`.

The agent's `instructions` open every run as its system prompt, so you needn't send one.

### Images, audio and files

A user turn's content can be a list of parts, as `chat.completions` takes them, so a message can carry more than text. JAC hands every part to your provider as you sent it, and keeps it in the transcript the same way.

| Part | What it carries | By link | Inline |
| --- | --- | --- | --- |
| `image_url` | An image | A URL your provider can reach | A base64 `data:` URL |
| `input_audio` | Audio, `wav` or `mp3` | No | Base64 `data`, with its `format` |
| `file` | A PDF | No: upload it to your provider and send its `file_id` | Base64 `file_data`, with its `filename` |

```python
import base64

with open("invoice.pdf", "rb") as handle:
    invoice = base64.b64encode(handle.read()).decode()

messages = [
    {
        "role": "user",
        "content": [
            {"type": "text", "text": "Does this invoice match the receipt?"},
            {
                "type": "file",
                "file": {
                    "filename": "invoice.pdf",
                    "file_data": f"data:application/pdf;base64,{invoice}",
                },
            },
            {"type": "image_url", "image_url": {"url": "https://example.com/receipt.jpg"}},
        ],
    }
]
```
```typescript
import { readFile } from "node:fs/promises";

const invoice = (await readFile("invoice.pdf")).toString("base64");

const messages = [
  {
    role: "user",
    content: [
      { type: "text", text: "Does this invoice match the receipt?" },
      {
        type: "file",
        file: {
          filename: "invoice.pdf",
          file_data: `data:application/pdf;base64,${invoice}`,
        },
      },
      { type: "image_url", image_url: { url: "https://example.com/receipt.jpg" } },
    ],
  },
];
```

### Video and other providers' parts

`chat.completions` has no part for video, but providers whose models watch it add one, `video_url`, and JAC passes it through like any other. Which parts a model reads is up to its provider:

| Provider | Images | Audio | PDFs | Video |
| --- | --- | --- | --- | --- |
| OpenAI | By link or inline | Inline | Inline, or a `file_id` | No |
| Gemini, on its OpenAI-compatible endpoint | Inline | Inline | No | No |
| Meta Muse | By link or inline | Inline | Inline, or a `file_id` | `video_url`: an MP4, by link or inline |
| OpenRouter | By link or inline | Inline | Inline; turned to text for models that can't read PDFs | `video_url`, on models that watch it, like Gemini |

```python
{
    "type": "video_url",
    "video_url": {"url": "https://example.com/walkthrough.mp4"},
}
```
```typescript
{
  type: "video_url",
  video_url: { url: "https://example.com/walkthrough.mp4" },
}
```

Each provider sets its own formats and limits, and a router may hand a part only to the models that take it: check your provider's docs for the model you run.

### Links

A link inside a part, like an image's or a video's `url`, is fetched by your provider, so it must be public, or signed for long enough to be read, like a presigned S3 URL. A link in a turn's text is only text: the model sees the address, not what's behind it. To have the agent read one, give it [Fetch URL](/docs/fetch-url) or [Watch YouTube](/docs/watch-youtube), and it takes the link from the message and calls the tool itself.

## Read its events

A run is an async iterator of [events](/docs/streaming-events), and starts when you ask for its first one. A `finished` event closes each turn, and the run ends after the last. To hand them on to your app as they arrive, see [Send events to your app](/docs/streaming-events#send-events-to-your-app).

## Run ids

A run's `run_id` names it while it runs: [client tool](/docs/client-tools) results and messages that [steer it](#steer-a-live-run) reach it by that id, and you can record its [usage](/docs/usage-and-cost) under it. Leave it out and one is made for you.

Pass your own, like the id your app gave the user's message, and a request that arrives twice can't run the agent twice. While a run is running, another with its id raises `DuplicateRunError` as it starts; the id is free again once the first has finished.

```python
from jac import DuplicateRunError, Run

run = Run(
    agent,
    client=client,
    messages=messages,
    run_id=message_id,
)
try:
    async for event in run:
        await send(event)
except DuplicateRunError:
    pass  # this message's run is already under way
```
```typescript
import { DuplicateRunError, Run } from "jac-ai";

const run = new Run(agent, { client, messages, runId: messageId });
try {
  for await (const event of run) await send(event);
} catch (error) {
  // this message's run is already under way
  if (!(error instanceof DuplicateRunError)) throw error;
}
```

## Steer a live run

`Run.steer` sends a user message to a run that's under way, so your user can redirect the agent without stopping it.

{{flow:steer}}

It finds the run by its id, so any request on the server running it can steer it:

```python
from jac import Run


async def handle_steer(request):
    body = request.json  # what your app sent
    steered = await Run.steer(
        run_id=body["run_id"],
        content=body["content"],
        user_id=request.user.id,  # who sent it
    )
    return {"steered": steered}
```
```typescript
import { Run } from "jac-ai";

async function handleSteer(request) {
  const body = request.json; // what your app sent
  const steered = await Run.steer({
    runId: body.runId,
    content: body.content,
    userId: request.user.id, // who sent it
  });
  return { steered };
}
```

`content` is a string or a list of parts, as in any [user message](#images-audio-and-files). `user_id` must be the one the run was started with.

### When a message isn't taken

`steer` returns true when the run takes the message, and it's appended to the run so the next turn can answer it. Otherwise it returns false, and the message goes nowhere:

| Run | Why it can't take the message |
| --- | --- |
| One that has ended, or hasn't started | It has no turn under way to join |
| One on its last turn | [`max_iterations`](/docs/agents#cap-how-many-turns-a-run-takes) leaves no turn to answer it |
| One started for another user | Its `user_id` isn't the one you passed |
| One on another server | `steer` finds only runs on its own: [route the message](/docs/client-tools#run-on-several-servers) as you would a client tool's result |

From the handler above, your app gets:

```json Result
{
  "steered": false
}
```

So your UI can put the message back in the composer, ready for your user to send as the next turn:

```python
response = await send_steer(run_id, content)  # your request
if not response["steered"]:
    composer.restore(content)
```
```typescript
const { steered } = await sendSteer(runId, content); // your request
if (!steered) composer.restore(content);
```

There's nothing to undo in your store: only a message the run takes joins the `messages` you [keep](/docs/transcripts#keep-the-transcript).
