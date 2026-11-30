import { featureAgents } from "@/marketing/Features/agents/featureAgents";
import type { AdminRun } from "@/marketing/Features/usage/AdminRun";

const thousands = new Intl.NumberFormat("en-US");

/** One turn of the live run: the steps it streamed, and the run's totals in the finished event that closed it, so far, never the turn's alone. */
export type LiveRunTurn = { steps: ReadonlyArray<{ label: string; detail: string }>; tokens: number; costUsd: number };

const turns: ReadonlyArray<LiveRunTurn> = [
  { steps: [{ label: "Searched web", detail: "asyncio 3.13 changes" }], tokens: 1334, costUsd: 0.0012 },
  {
    steps: [
      { label: "Fetched page", detail: "docs.python.org" },
      { label: "Watched video", detail: "asyncio in 3.13" },
    ],
    tokens: 2486,
    costUsd: 0.0025,
  },
  { steps: [{ label: "Answered", detail: "3 lines" }], tokens: 3108, costUsd: 0.0034 },
];

/**
 * The run that goes while you watch, a turn at a time. Each turn's finished
 * event carries the run's totals so far, and your app logs it in place of the
 * one before, so the run's row always holds the latest. Sample data.
 */
export const liveRun = {
  id: "run_8f2c",
  agent: featureAgents.research,
  customer: "northwind",
  turns,
  /**
   * The run's row in the usage table, as the last finished turn logged it.
   * @param logged How many turns have finished, from 1.
   */
  rowAfter(logged: number): AdminRun {
    const { tokens, costUsd } = turns[logged - 1];
    return { id: liveRun.id, agent: liveRun.agent, customer: liveRun.customer, tokens: thousands.format(tokens), cost: `$${costUsd.toFixed(4)}` };
  },
};
