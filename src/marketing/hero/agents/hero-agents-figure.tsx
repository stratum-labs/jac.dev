"use client";

import { AgentsStage } from "@/marketing/hero/agents/agents-stage";
import { AgentJobsOverlay } from "@/marketing/hero/agents/agent-jobs-overlay";

/**
 * The hero's jacks and ball, each jack an agent: hover one and its job plays
 * out on its name tag, from a user's message to its outcome, a pool of light
 * swelling under it as it works.
 */
export function HeroAgentsFigure() {
  return <AgentsStage overlay={(props) => <AgentJobsOverlay {...props} />} />;
}
