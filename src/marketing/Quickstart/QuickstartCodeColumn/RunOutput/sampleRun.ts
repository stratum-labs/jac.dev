import type { RunEvent } from "@/marketing/runEvent";

export type RunFrame = { events: ReadonlyArray<RunEvent>; reply: string };

/** The search step as the model has written only part of its query: the detail fills in as the call streams. */
const searchingStarted = { kind: "tool_call", label: "Searching the web", detail: "asyncio", status: "running" } as const;
const searching = { kind: "tool_call", label: "Searching the web", detail: "asyncio 3.13 changes", status: "running" } as const;
const searched = { kind: "tool_result", label: "Searched web", detail: "asyncio 3.13 changes", status: "done" } as const;
const fetching = { kind: "tool_call", label: "Fetching page", detail: "docs.python.org/3.13/whatsnew", status: "running" } as const;
const fetched = { kind: "tool_result", label: "Fetched page", detail: "docs.python.org/3.13/whatsnew", status: "done" } as const;
const finished = { kind: "finished", label: "Run finished", detail: "2 tools · 1,842 tokens · $0.0021", status: "done" } as const;

const reply = "3.13 adds asyncio.TaskGroup.cancel(), a faster as_completed(), and…";

/** A short research run, frame by frame, as the SDK would stream it. The last frame is the resting state. */
export const sampleRun: ReadonlyArray<RunFrame> = [
  { events: [searchingStarted], reply: "" },
  { events: [searching], reply: "" },
  { events: [searched, fetching], reply: "" },
  { events: [searched, fetched], reply: reply.slice(0, 28) },
  { events: [searched, fetched], reply },
  { events: [searched, fetched, finished], reply },
];
