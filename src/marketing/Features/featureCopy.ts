import { anchors } from "@/marketing/anchors";

/** The features grid's words: the section heading, then one card per capability, each with the anchor that links to it. */
export const featureCopy = {
  title: "Everything you want from an agent",
  /** A heading that makes the section's claim, for trying in its place. */
  claim: "See every step, run tools anywhere, know the cost",
  lead: "Stream every step to your UI, execute tools locally from anywhere, call hosted tools with one key, and know what every run cost.",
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
      title: "Execute tools locally, from anywhere",
      lead: "Build agents that can execute tools locally from anywhere. If your agent runs in the cloud and its tools live in your app, like an edit in a code editor, the client tool bridge waits while your app does the work, then hands the result back to the agent.",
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
      title: "Tokens and cost on every turn",
      lead: "Every turn ends with a finished event: the tokens the run has spent, what it has cost, and the conversation so far. Show it, log it, or bill for it.",
    },
  ],
} as const;
