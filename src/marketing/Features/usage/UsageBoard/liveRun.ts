import { featureAgents } from "@/marketing/Features/agents/featureAgents";
import type { AdminRun } from "@/marketing/Features/usage/AdminRun";
import { finishedRun } from "@/marketing/Features/usage/UsageBoard/RunLogDrawer/finishedRun";

const thousands = new Intl.NumberFormat("en-US");

/** The run that finishes while you watch: its row is built from the finished event. Sample data. */
export const liveRun: AdminRun = {
  id: "run_8f2c",
  agent: featureAgents.research,
  customer: "northwind",
  tokens: thousands.format(finishedRun.tokens),
  cost: `$${finishedRun.costUsd.toFixed(4)}`,
};
