import { featureAgents } from "@/marketing/features/agents/feature-agents";

/** One hosted tool call, as the page lists it. */
export type ToolCall = {
  /** A billing product id. */
  tool: "search" | "fetch" | "watch";
  input: string;
  agent: typeof featureAgents.research;
  took: string;
};

/** A research run's hosted tool calls, as the JAC console lists them, in the order it made them. Sample data. */
export const toolCallsLog: ReadonlyArray<ToolCall> = [
  { tool: "search", input: "asyncio 3.13 changes", agent: featureAgents.research, took: "820ms" },
  { tool: "watch", input: "youtu.be/asyncio-313", agent: featureAgents.research, took: "2.1s" },
  { tool: "fetch", input: "docs.python.org/3.13/whatsnew", agent: featureAgents.research, took: "410ms" },
];
