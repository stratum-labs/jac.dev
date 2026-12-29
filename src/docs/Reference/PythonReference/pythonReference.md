# Python reference

Every name the SDK exports, and what each takes. Install `jac-ai`; import it as `jac`, and the hosted tools from `jac.tools`.

```python
from jac import Agent, ClientTool, DuplicateRunError, PreparedCall, Run, RunContext, ThinkingLabels, Tool, ToolLabels, ToolResult
from jac.tools import FetchUrl, SearchWeb, WatchYoutube
```

## Agents and runs

### Agent

What a run puts to work. See [Agents](/docs/agents).

| Field | Type | Default |
| --- | --- | --- |
| `instructions` | `str` | Required |
| `model` | `str` | Required |
| `tools` | `list[Tool]` | `[]` |
| `max_iterations` | `int`, at least 1 | `25` |
| `effort` | `str \| None` | `None` |
| `thinking` | `ThinkingLabels` | `ThinkingLabels()` |
| `executable` | `frozenset[str] \| None`: tool names allowed to run | `None`, all of them |
| `turn_suffix` | `str \| None`: added to the last user message each turn | `None` |
| `final_turn_template` | `str`, with `{current}` and `{max_iterations}` | The final-turn note |

### ThinkingLabels

| Field | Type | Default |
| --- | --- | --- |
| `running` | `str` | `"Thinking"` |
| `done` | `str` | `"Thought"` |

### Run

One go of an agent at a conversation, iterated for its events. See [Runs](/docs/runs).

| Argument | Type | Default |
| --- | --- | --- |
| `agent` | `Agent` | Required |
| `client` | An async `chat.completions` client | Required |
| `messages` | `list[dict]`, ending with a user turn | Required |
| `run_id` | `str` | Made for you |
| `user_id` | `str \| None` | `None` |

`async for event in run` yields its [events](/docs/streaming-events). `await Run.submit(run_id=..., tool_call_id=..., result=..., user_id=...)` answers a client tool's call, from any request on the server the run is on, and returns `False` when no run there is waiting on that call for that user.

`await Run.steer(run_id=..., content=..., user_id=...)` sends a user message, a `str` or a `list[dict]` of content parts, to a live run on that server, and returns `True` when the run takes it. It returns `False` when none there matches that `run_id` and `user_id`, or the run is on the last turn `max_iterations` allows. Leave `user_id` out for a run started without one. See [Steer a live run](/docs/runs#steer-a-live-run).

### RunContext

What a tool's function is told about the run it's in.

| Field | Type |
| --- | --- |
| `run_id` | `str` |
| `user_id` | `str \| None` |

### DuplicateRunError

Raised as a run starts when another run with the same `run_id` is still running on that server. See [Run ids](/docs/runs#run-ids).

| Field | Type |
| --- | --- |
| `run_id` | `str`, the id already running |

## Tools

### Tool

| Field | Type | Default |
| --- | --- | --- |
| `name` | `str`, unique on its agent | Required |
| `description` | `str` | Required |
| `parameters` | `dict`, a JSON Schema | Required |
| `server` | `async (arguments: dict, ctx: RunContext) -> ToolResult` | `None` |
| `client` | `ClientTool` | `None` |
| `labels` | `ToolLabels` | `None`, the tool's name |

Give exactly one of `server` or `client`.

### ToolLabels

| Field | Type | Default |
| --- | --- | --- |
| `running` | `str` | Required |
| `done` | `str` | Required |
| `detail` | `str`, the argument read for the step's detail | `None` |

### ToolResult

| Field | Type | Default |
| --- | --- | --- |
| `content` | `str`, what the model reads | Required |
| `detail` | `str`, the done step's detail | `None` |
| `tokens` | `dict[str, int]` | `None` |
| `cost_usd` | `float` | `None` |

### ClientTool

| Field | Type | Default |
| --- | --- | --- |
| `timeout_s` | `float`, seconds | `240.0` |
| `prepare` | `async (arguments: dict, ctx: RunContext) -> PreparedCall` | `None` |
| `finalize` | `async (result: ToolResult, ctx: RunContext) -> ToolResult` | `None` |

### PreparedCall

| Field | Type | Default |
| --- | --- | --- |
| `arguments` | `dict`, what your app gets | Required |
| `error` | `ToolResult`, to answer the model without asking your app | `None` |

## Hosted tools

| Constructor | Tool name the model calls | Takes |
| --- | --- | --- |
| `SearchWeb()` | `search_web` | `query` |
| `FetchUrl()` | `fetch_url` | `url` |
| `WatchYoutube()` | `watch_youtube` | `url` |

### SearchWeb

Its options shape every search the agent runs, and all of them can be left out. See [Search Web](/docs/search-web#options) for what each one does.

| Option | Type | Default |
| --- | --- | --- |
| `num_results` | `int` | `5` |
| `search_type` | `str` | `"auto"` |
| `include_domains` | `list[str] \| None` | `None`, every domain |
| `exclude_domains` | `list[str] \| None` | `None` |
| `start_published_date` | `str \| None`, in ISO 8601 | `None`, any date |
| `end_published_date` | `str \| None`, in ISO 8601 | `None`, any date |
| `max_age_hours` | `int \| None`, hours | `None`, cached text where there is any |
