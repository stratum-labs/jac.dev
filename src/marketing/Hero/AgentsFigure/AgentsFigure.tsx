"use client";

import { AgentsStage } from "@/marketing/Hero/AgentsFigure/AgentsStage";
import { AgentJobsOverlay } from "@/marketing/Hero/AgentsFigure/AgentJobsOverlay/AgentJobsOverlay";

/**
 * The hero's jacks and ball, each jack an agent: hover one and its job plays
 * out on its name tag, from a user's message to its outcome, a pool of light
 * swelling under it as it works.
 */
export function AgentsFigure() {
  return <AgentsStage overlay={(props) => <AgentJobsOverlay {...props} />} />;
}
