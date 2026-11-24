import type { FeatureAgent } from "@/marketing/features/agents/feature-agents";

/** One run, as your admin's usage table lists it: its id, the agent that ran, the customer it ran for, its tokens, and its cost. */
export type AdminRun = {
  id: string;
  agent: FeatureAgent;
  customer: string;
  tokens: string;
  cost: string;
};
