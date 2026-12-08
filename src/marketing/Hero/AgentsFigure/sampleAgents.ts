import type { AgentStep, SampleAgent } from "@/marketing/Hero/AgentsFigure/sampleAgent";
import type { EventKind } from "@/marketing/runEvent";

const toolCall = (tool: string, running: string, done: string, detail: string, kind: EventKind = "tool_call"): AgentStep => ({
  tool,
  running: { kind, label: running, detail, status: "running" },
  done: { kind: kind === "tool_call" ? "tool_result" : kind, label: done, detail, status: "done" },
});

const research: SampleAgent = {
  name: "research",
  alone: { from: "dana", ask: "What do the best pricing pages do?", outcome: "Summary of 6 pricing pages" },
  steps: [
    toolCall("search_web", "Searching the web", "Searched the web", "dark pricing pages"),
    toolCall("fetch_page", "Reading pages", "Read pages", "6 examples"),
  ],
};

const design: SampleAgent = {
  name: "design",
  alone: { from: "theo", ask: "Draft a dark pricing page", outcome: "Mockup ready, 12 tokens exported" },
  steps: [
    toolCall("draft_mockup", "Drafting mockup", "Drafted mockup", "pricing · dark"),
    { ...toolCall("ask_user", "Asking the user", "User approved", "Keep the sage accent?", "client_tool"), answer: "Yes, keep the sage" },
    toolCall("export_tokens", "Exporting tokens", "Exported tokens", "12 colors"),
  ],
};

const coding: SampleAgent = {
  name: "coding",
  alone: { from: "sam", ask: "Ship dark mode on pricing", outcome: "PR #212 is ready for review" },
  steps: [
    toolCall("edit_file", "Editing files", "Edited files", "pricing.tsx"),
    toolCall("run_tests", "Running tests", "Ran tests", "24 passed"),
    toolCall("open_pr", "Opening PR", "Opened PR", "#212"),
  ],
};

/**
 * The sample agents the site shows at work: a team of three in a product built
 * on JAC, each asked for something by one of its users. Research looks into
 * pricing pages, design drafts one (checking a choice with its user), and
 * coding ships it.
 */
export const sampleAgents = { research, design, coding };
