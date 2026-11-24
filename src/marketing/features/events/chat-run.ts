import type { Site } from "@/marketing/features/sites/site-favicon";
import type { RunEvent } from "@/sdk/events/run-event";

/** What a trace step did, for its icon. */
export type StepKind = "thinking" | "search" | "fetch" | "watch";


/** One line in the agent's trace: the streamed event, and the site it touched. */
export type TraceStep = {
  id: string;
  step: StepKind;
  event: RunEvent;
  site?: Site;
};

export type ChatFrame = {
  steps: ReadonlyArray<TraceStep>;
  /** How many lines of the answer have streamed in. */
  replyLines: number;
  finished: boolean;
};

function step(
  id: string,
  kind: StepKind,
  running: string,
  done: string,
  detail: string,
  site?: Site,
) {
  return {
    running: {
      id,
      step: kind,
      site,
      event: { kind: "tool_call", label: running, detail, status: "running" },
    } as TraceStep,
    done: {
      id,
      step: kind,
      site,
      event: { kind: "tool_result", label: done, detail, status: "done" },
    } as TraceStep,
  };
}

const thinking = {
  running: {
    id: "think",
    step: "thinking",
    event: { kind: "thinking", label: "Thinking", status: "running" },
  } as TraceStep,
  done: {
    id: "think",
    step: "thinking",
    event: { kind: "thinking", label: "Thought", detail: "2s", status: "done" },
  } as TraceStep,
};
const search = step(
  "search",
  "search",
  "Searching the web",
  "Searched web",
  "asyncio 3.13 changes",
);
const whatsNew = step(
  "whatsnew",
  "fetch",
  "Fetching page",
  "Fetched page",
  "docs.python.org/3.13/whatsnew",
  "python",
);
const changelog = step(
  "changelog",
  "fetch",
  "Fetching page",
  "Fetched page",
  "github.com/python/cpython",
  "github",
);
const talk = step(
  "talk",
  "watch",
  "Watching video",
  "Watched video",
  "asyncio in 3.13",
  "youtube",
);

const all = [
  thinking.done,
  search.done,
  whatsNew.done,
  changelog.done,
  talk.done,
];

/** A research run, frame by frame, as the SDK streams it. The last frame is the resting state. */
export const chatRun: ReadonlyArray<ChatFrame> = [
  { steps: [thinking.running], replyLines: 0, finished: false },
  { steps: [thinking.done, search.running], replyLines: 0, finished: false },
  {
    steps: [thinking.done, search.done, whatsNew.running],
    replyLines: 0,
    finished: false,
  },
  {
    steps: [thinking.done, search.done, whatsNew.done, changelog.running],
    replyLines: 0,
    finished: false,
  },
  {
    steps: [
      thinking.done,
      search.done,
      whatsNew.done,
      changelog.done,
      talk.running,
    ],
    replyLines: 0,
    finished: false,
  },
  { steps: all, replyLines: 1, finished: false },
  { steps: all, replyLines: 2, finished: false },
  { steps: all, replyLines: 3, finished: true },
  { steps: all, replyLines: 3, finished: true },
  { steps: all, replyLines: 3, finished: true },
];
