# Client tools

A client tool runs in your app, not on your server: the agent calls it, the run waits, your app does the work and sends back the result. Use it for what only the user's machine can do, like editing a file open in their editor.

## How a call runs

The run streams a `client_tool` event to your app and waits. Your app does the work and submits the result, and the run hands it to the model.

{{flow:client-tools}}

## Define one

Give the tool a `ClientTool` in place of a handler.

```python
from jac import ClientTool, Tool, ToolLabels

str_replace = Tool(
    name="str_replace",
    description="Replace text in a file open in the user's editor.",
    parameters={
        "type": "object",
        "properties": {
            "path": {"type": "string"},
            "old": {"type": "string"},
            "new": {"type": "string"},
        },
        "required": ["path", "old", "new"],
    },
    client=ClientTool(),  # runs in your app, not on your server
    labels=ToolLabels(running="Editing", done="Edited", detail="path"),
)
```
```typescript
import { ClientTool, Tool } from "jac-ai";

const strReplace = new Tool({
  name: "str_replace",
  description: "Replace text in a file open in the user's editor.",
  parameters: {
    type: "object",
    properties: {
      path: { type: "string" },
      old: { type: "string" },
      new: { type: "string" },
    },
    required: ["path", "old", "new"],
  },
  client: new ClientTool(), // runs in your app, not on your server
  labels: { running: "Editing", done: "Edited", detail: "path" },
});
```

List it in the agent's `tools` like any other.

## Answer it

When the agent calls a client tool, the run yields a `client_tool` event and waits. Your server sends it on to your app like [any other event](/docs/streaming-events#send-events-to-your-app). Your app runs the tool and sends the result back in a request of its own, with the event's `run_id` and `tool_call_id`:

```json Result
{
  "run_id": "msg_5f1a",
  "tool_call_id": "call_07",
  "content": "Replaced 1 match"
}
```

Your server submits it, and the run hands it to the model. `Run.submit` finds the run waiting by its id, so any request on the server running it can answer:

```python
from jac import Run, ToolResult


async def handle_result(request):
    body = request.json  # what your app sent back
    return await Run.submit(
        run_id=body["run_id"],
        tool_call_id=body["tool_call_id"],
        result=ToolResult(content=body["content"]),
        user_id=request.user.id,  # who sent it
    )
```
```typescript
import { Run } from "jac-ai";

async function handleResult(request) {
  const body = request.json; // what your app sent back
  return Run.submit({
    runId: body.runId,
    toolCallId: body.toolCallId,
    result: { content: body.content },
    userId: request.user.id, // who sent it
  });
}
```

`user_id` is who sent the result, from your app's auth: the run takes it only for the user it was started for, so pass that same user when you start the run, `Run(..., user_id=request.user.id)`.

`submit` returns false when the run doesn't take the result: it already finished, an id is wrong, or the user isn't the one the run is for. The step still streams its `tool_call` and `tool_result` events, with the tool's labels, so your UI shows it like any other.

### When the tool fails

Send the error back as the result, its content starting `Error:`. The model reads it as the tool's result, like any other, and retries the call or carries on without it:

```json Result
{
  "run_id": "msg_5f1a",
  "tool_call_id": "call_07",
  "content": "Error: app.tsx isn't open."
}
```

If no result comes back in time, the model gets an error of its own: see [Errors handed to the model](/docs/errors#handed-to-the-model).

### Run on several servers

A run waits for its client tools in the process it runs in, and `Run.submit` finds it only there, so a result has to reach the server running it. A [run id](/docs/runs#run-ids) is likewise checked for duplicates only on its own server. Across several servers, cover both yourself:

| To | One approach |
| --- | --- |
| Get a result to its run | Route by `run_id`: a load balancer that hashes on it, or a Redis pub/sub channel per run, which the run's server listens on and submits from |
| Keep one run per id | Claim the id before the run starts, with Redis `SET run:<id> <server> NX EX <seconds>` or a unique row in your database, and release it once the run ends; the expiry frees it if a server dies mid-run |

## Time out

A run waits 240 seconds for a client tool's result, unless the tool sets `ClientTool(timeout_s=...)`. If the result doesn't come in time, the model gets `Error: client tool timed out.` and carries on.

## Shape what goes out and comes back

Two optional hooks run on your server, around the round trip to your app: `prepare` before a call goes out, and `finalize` before its result comes back to the model. Both get the run's context as `ctx`, with the `user_id` the run is for.

### Prepare a call

`prepare` gets the model's arguments and returns a `PreparedCall`, whose arguments are the ones your app gets. Here it downloads the file a link points to, so your app is handed the file, not the link:

```python
from jac import ClientTool, PreparedCall, RunContext, Tool, ToolResult


async def download_link(
    arguments: dict,
    ctx: RunContext,
) -> PreparedCall:
    url = arguments["url"]
    if not url.startswith("https://"):
        refused = ToolResult(content="Error: the link must be HTTPS.")
        return PreparedCall(arguments=arguments, error=refused)
    file = await files.download(url, owner=ctx.user_id)  # your file store
    return PreparedCall(arguments={**arguments, "file_id": file.id})


attach_file = Tool(
    ...,  # name, description and parameters, as in Define one
    client=ClientTool(prepare=download_link),
)
```
```typescript
import { ClientTool, Tool } from "jac-ai";

const attachFile = new Tool({
  // name, description and parameters, as in Define one
  client: new ClientTool({
    prepare: async (args, ctx) => {
      if (!args.url.startsWith("https://")) {
        const refused = { content: "Error: the link must be HTTPS." };
        return { arguments: args, error: refused };
      }
      // your file store
      const file = await files.download(args.url, {
        owner: ctx.userId,
      });
      return { arguments: { ...args, file_id: file.id } };
    },
  }),
});
```

Your app's `client_tool` event carries the file beside the link:

```json Arguments
{
  "url": "https://example.com/q3-report.pdf",
  "file_id": "file_8f2c"
}
```

A call with an `error` never reaches your app: the model reads the error as the tool's result.

### Finalize a result

`finalize` gets your app's result and returns the `ToolResult` the model reads. Here your app sends back the id of the file the user has open, and `finalize` reads the file into text:

```python
from dataclasses import replace

from jac import ClientTool, RunContext, Tool, ToolResult


async def read_file(result: ToolResult, ctx: RunContext) -> ToolResult:
    # your file store turns the PDF into text
    text = await files.text(result.content, owner=ctx.user_id)
    return replace(result, content=text)


read_open_file = Tool(
    ...,  # name, description and parameters, as in Define one
    client=ClientTool(finalize=read_file),
)
```
```typescript
import { ClientTool, Tool } from "jac-ai";

const readOpenFile = new Tool({
  // name, description and parameters, as in Define one
  client: new ClientTool({
    finalize: async (result, ctx) => {
      // your file store turns the PDF into text
      const text = await files.text(result.content, {
        owner: ctx.userId,
      });
      return { ...result, content: text };
    },
  }),
});
```

Your app sent `file_8f2c`; the model reads the file:

```text Result
Q3 report

Revenue rose 12% on the quarter, led by …
```
