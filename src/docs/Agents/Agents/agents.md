# Agents

An agent is what a run puts to work: its instructions, the model it runs on, and the tools it may call. Define it once and run it as often as you like.

## Define an agent

{{quickstart:define}}

## Fields

| Field | What it sets | Default |
| --- | --- | --- |
| `instructions` | The system prompt the run opens with | Required |
| `model` | The model, by your provider's name for it | Required |
| `tools` | The tools the agent may call | None |
| `max_iterations` | The most model turns a run takes | `25` |
| `effort` | How hard a reasoning model thinks: see [Reasoning effort](#reasoning-effort) | The provider's |
| `thinking` | The labels thinking shows: `ThinkingLabels(running=, done=)` | Thinking, Thought |
| `executable` | The tools allowed to run, by name, out of `tools` | All of them |
| `turn_suffix` | Text added to the last user message on every turn: see [Add context without breaking the cache](#add-context-without-breaking-the-cache) | None |
| `final_turn_template` | The note the last turn gets when tools turn off | See below |

Tool names must be unique, and `max_iterations` at least 1: an agent that breaks either raises `ValueError` as you create it.

## Reasoning effort

Set `effort` to how hard a reasoning model should think before it answers. JAC sends it on every turn as `reasoning_effort`, the field most providers read on `chat.completions`, and passes the value through as you wrote it: use one your provider and model accept, like `"low"` or `"high"`. Leave it out and the provider's default stands.

```python
agent = Agent(
    instructions="Plan the migration.",
    model="gpt-5",
    effort="high",
)
```
```typescript
const agent = new Agent({
  instructions: "Plan the migration.",
  model: "gpt-5",
  effort: "high",
});
```

The levels differ by provider and model: some add `"none"` to turn thinking off, or `"minimal"`, `"xhigh"` or `"max"`. A provider that sets thinking with a field of its own, like Qwen's `enable_thinking` on DashScope or the `thinking` Anthropic's endpoint reads, doesn't take `effort`, and its models think as that provider defaults.

## Cap how many turns a run takes

Each turn, the model either replies or calls tools, and the run ends the first time it replies without calling one, unless you [steer it](/docs/runs#steer-a-live-run). `max_iterations` caps the turns: if the model is still calling tools on the last one, that turn runs with tools turned off and a note asking for a concise summary, so the run always ends with an answer. Set `final_turn_template` to word the note your way; it fills in `{current}` and `{max_iterations}`:

```python
agent = Agent(
    instructions="You are a research agent. Cite your sources.",
    model="anthropic/claude-opus-5.5",
    tools=[SearchWeb(), FetchUrl()],
    max_iterations=8,
    final_turn_template=(
        "Turn {current} of {max_iterations}: tools are off. "
        "Answer with what you've found so far."
    ),
)
```
```typescript
const agent = new Agent({
  instructions: "You are a research agent. Cite your sources.",
  model: "anthropic/claude-opus-5.5",
  tools: [new SearchWeb(), new FetchUrl()],
  maxIterations: 8,
  finalTurnTemplate:
    "Turn {current} of {max_iterations}: tools are off. " +
    "Answer with what you've found so far.",
});
```

Without it, the note reads `Final turn ({current}/{max_iterations}): tools are disabled. Respond with a concise summary for the user.`

When a run reaches the cap, its last `finished` event has `hit_max_iterations` set, so your UI can say the answer stopped short:

```python
if event.kind == "finished" and event.hit_max_iterations:
    show_notice("Stopped at the turn limit: the answer may be partial.")
```
```typescript
if (event.kind === "finished" && event.hitMaxIterations) {
  showNotice("Stopped at the turn limit: the answer may be partial.");
}
```

> [!NOTE]
> With `max_iterations=1`, the run's one turn keeps its tools. If the model calls one, the run ends on its result, without a reply, and `hit_max_iterations` stays false.

## Add context without breaking the cache

`turn_suffix` is text JAC adds to the end of the last user message on every turn. The model reads it, but the transcript doesn't keep it: the run hands back the conversation as it was written.

Put what changes from run to run here, not in `instructions`. The instructions open every request, so changing them starts your provider's prompt cache over; the last user message comes after everything the cache holds. And it's the closest text to the question the model is answering, so the model reads it as current.

Good uses:

| Add | Why it helps |
| --- | --- |
| Today's date | The model knows how recent "recent" is, and doesn't take sources newer than its training for mistakes |
| The agent's mode, like planning or building | With [`executable`](#tools-the-model-sees-but-can-t-run) limiting its tools, the model knows why some won't run |
| How to answer, like the format your UI renders | A model drifts from a format over a long conversation |
| Who it's helping: their time zone, plan, or the page they're on | The model answers for them, not a generic user |

Build the agent as each run starts, so its suffix is that run's own:

```python
from datetime import date


def research_agent() -> Agent:
    return Agent(
        instructions="You are a research agent. Cite your sources.",
        model="anthropic/claude-opus-5.5",
        tools=[SearchWeb(), FetchUrl()],
        turn_suffix=f"Today is {date.today():%A, %d %B %Y}.",
    )
```
```typescript
function researchAgent(): Agent {
  const today = new Date().toLocaleDateString("en-GB", {
    dateStyle: "full",
  });
  return new Agent({
    instructions: "You are a research agent. Cite your sources.",
    model: "anthropic/claude-opus-5.5",
    tools: [new SearchWeb(), new FetchUrl()],
    turnSuffix: `Today is ${today}.`,
  });
}
```

Since the transcript doesn't keep the suffix, the message that carried it reads without it once the next user turn arrives, and the cache reads again from there: one turn's worth, not the whole conversation.

## Tools the model sees but can't run

`executable` limits which tools may run without hiding the rest from the model. A call to a tool outside it returns `This tool is not available in the current mode.` to the model, which then carries on. Use it for modes: a planning mode that can read but not edit, say. It keeps the agent's tools, and so its provider's prompt cache, the same across modes; to hand a conversation to another agent instead, see [Change agents mid-conversation](/docs/transcripts#change-agents-mid-conversation).

Here `str_replace` is the editing tool from [Client tools](/docs/client-tools#define-one):

```python
agent = Agent(
    instructions="Plan the change. Don't edit yet.",
    model="anthropic/claude-opus-5.5",
    tools=[SearchWeb(), FetchUrl(), str_replace],
    executable=frozenset({"search_web", "fetch_url"}),
)
```
```typescript
const agent = new Agent({
  instructions: "Plan the change. Don't edit yet.",
  model: "anthropic/claude-opus-5.5",
  tools: [new SearchWeb(), new FetchUrl(), strReplace],
  executable: ["search_web", "fetch_url"],
});
```
