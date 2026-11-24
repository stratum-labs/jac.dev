import { featureAgents } from "@/marketing/features/agents/feature-agents";
import type { AdminRun } from "@/marketing/features/usage/admin-run";

/** The runs before the one that lands, newest first. Sample data. */
export const earlierRuns: ReadonlyArray<AdminRun> = [
  { id: "run_8f1a", agent: featureAgents.coding, customer: "acme", tokens: "12,604", cost: "$0.0137" },
  { id: "run_8e9d", agent: featureAgents.support, customer: "globex", tokens: "1,280", cost: "$0.0013" },
  { id: "run_8e71", agent: featureAgents.research, customer: "initech", tokens: "4,912", cost: "$0.0051" },
];
