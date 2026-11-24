import { product } from "@/site/product";

/**
 * The hero's words: the headline in parts around its highlight, the lead, the two actions, and the label of each agent's focus button.
 */
export const heroCopy = {
  /**
   * The headline, in parts: the words before the highlight, the highlight in
   * the brand's colour, and the words after.
   */
  headline: { before: "Build ", accent: "agents", after: " in minutes" },
  /** The line under the headline: what the SDK is, what you build with it, and that your sessions stay yours. */
  lead: `${product.name} is a lightweight agent SDK with strong defaults. Build agents and AI products with any model provider, UI-ready events, and sessions that stay yours.`,
  actions: { primary: "Get API key", secondary: "Read the docs" },
  /** Each jack's keyboard key, read out: focusing it plays that agent's job. */
  showAgent: (name: string) => `Show the ${name} agent at work`,
} as const;
