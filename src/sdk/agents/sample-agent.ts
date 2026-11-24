import type { RunEvent } from "@/sdk/events/run-event";

/** One tool call in a run: the event while it runs, and once it is done; for one that asks the user, what they answered. */
export type AgentStep = { tool: string; running: RunEvent; done: RunEvent; answer?: string };

/**
 * An agent as an app built on JAC would define one, and a job it does: who
 * asks it (one of the product's users), what they ask, the steps it takes,
 * and how it ends up.
 */
export type SampleAgent = {
  name: string;
  alone: { from: string; ask: string; outcome: string };
  steps: ReadonlyArray<AgentStep>;
};
