import { featureAgents } from "@/marketing/features/agents/feature-agents";
import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { finishedRun } from "@/marketing/features/usage/finished-run";

const count = new Intl.NumberFormat("en-US");

/** The run that finishes while you watch: its row is built from the finished event. Sample data. */
export const landingRun: AdminRun = {
  id: "run_8f2c",
  agent: featureAgents.research,
  customer: "northwind",
  tokens: count.format(finishedRun.tokens),
  cost: `$${finishedRun.costUsd.toFixed(4)}`,
};
