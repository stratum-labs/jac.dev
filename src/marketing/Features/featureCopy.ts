import { anchors } from "@/marketing/anchors";

/** The features grid's words: the section heading, then one card per capability, each with the anchor that links to it. */
export const featureCopy = {
  title: "Everything you want from an agent",
  /** A heading that makes the section's claim, for trying in its place. */
  claim: "See every step, run tools anywhere, know the cost",
  lead: "Stream every step to your UI, run tools in any app you connect, call hosted tools with one key, and know what every run cost.",
  cards: [
    {
      id: "events",
      anchor: anchors.uiReadySteps,
      title: "Every step, ready to render",
      lead: "Thinking, tool calls, and results stream as typed events with ready-made labels. Render them as they arrive; no parsing, no prompt tricks.",
    },
    {
      id: "bridge",
      anchor: anchors.clientTools,
      title: "Cloud agents, local execution",
      lead: "Run a durable agent on your own server and its tools in a local-first app, like a code editor. With the optional client tool bridge, the agent picks a tool, your app runs it, and the agent waits for the result before its next step, out of the box.",
    },
    {
      id: "hosted",
      anchor: anchors.hostedTools,
      title: "The tools every agent needs",
      lead: "Give your agents web search, page fetching, and YouTube watching. JAC runs the infrastructure behind them and bills each call to your API key.",
    },
    {
      id: "cost",
      anchor: anchors.runCost,
      title: "Tokens and cost on every run",
      lead: "Every run ends with a finished event: the tools it used, the tokens it spent, and what it cost. Show it, log it, or bill for it.",
    },
  ],
} as const;
