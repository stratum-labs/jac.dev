import { product } from "@/site/product";

/**
 * The hero's words: the headline in parts around its highlight, the lead, the two actions, and the label of each agent's focus button.
 */
export const heroCopy = {
  /**
   * The headline, in parts: the words before the highlight, the highlight in
   * the brand's colour, and the words after.
   */
  headline: { before: "Build ", accent: "AI agents", after: " in minutes" },
  /** The line under the headline: what the SDK is, then the claims the sections below it show. Plain text, so nothing in it competes with the actions. */
  lead: `${product.name} is a lightweight agent SDK that lets you plug in any provider. Stream UI-ready steps, call hosted tools with one key, and see what every run cost.`,
  actions: { primary: "Get API key", secondary: "Read the docs" },
  /** Each jack's keyboard key, read out: focusing it plays that agent's job. */
  showAgent: (name: string) => `Show the ${name} agent at work`,
} as const;
