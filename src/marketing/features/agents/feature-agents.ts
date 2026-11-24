import type { ModelProvider } from "@/sdk/model-providers";

/** An agent at work in a feature's visual: its name, its id in code, and the model it runs on. */
export type FeatureAgent = {
  name: string;
  slug: string;
  model: ModelProvider["id"];
};

/** The agents at work across the feature visuals, each on a different model. Sample data. */
export const featureAgents = {
  research: { name: "Research agent", slug: "research-agent", model: "claude" },
  coding: { name: "Coding agent", slug: "coding-agent", model: "kimi" },
  support: { name: "Support agent", slug: "support-agent", model: "gemini" },
} as const satisfies Record<string, FeatureAgent>;
