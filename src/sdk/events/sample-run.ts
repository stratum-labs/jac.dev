import type { RunEvent } from "@/sdk/events/run-event";

export type RunFrame = { events: ReadonlyArray<RunEvent>; reply: string };

const thinking = { kind: "thinking", label: "Thinking", status: "running" } as const;
const thought = { kind: "thinking", label: "Thought", status: "done" } as const;
const searching = { kind: "tool_call", label: "Searching the web", detail: "asyncio 3.13 changes", status: "running" } as const;
const searched = { kind: "tool_result", label: "Searched web", detail: "asyncio 3.13 changes", status: "done" } as const;
const fetching = { kind: "tool_call", label: "Fetching page", detail: "docs.python.org/3.13/whatsnew", status: "running" } as const;
const fetched = { kind: "tool_result", label: "Fetched page", detail: "docs.python.org/3.13/whatsnew", status: "done" } as const;
const finished = { kind: "finished", label: "Run finished", detail: "2 tools · 1,842 tokens · $0.0021", status: "done" } as const;

const reply = "3.13 adds asyncio.TaskGroup.cancel(), a faster as_completed(), and…";

/** A short research run, frame by frame, as the SDK would stream it. The last frame is the resting state. */
export const sampleRun: ReadonlyArray<RunFrame> = [
  { events: [thinking], reply: "" },
  { events: [thought, searching], reply: "" },
  { events: [thought, searched, fetching], reply: "" },
  { events: [thought, searched, fetched], reply: reply.slice(0, 28) },
  { events: [thought, searched, fetched], reply },
  { events: [thought, searched, fetched, finished], reply },
];
