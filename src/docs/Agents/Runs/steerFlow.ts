import type { ToolCallFlowData } from "@/docs/md/primitives/ToolCallFlow/ToolCallFlowData";

/** How a message steers a live run: sent mid-turn, it joins the conversation once the turn's tools finish, and the next turn answers it. */
export const steerFlow: ToolCallFlowData = {
  label: "How a message steers a live run",
  lanes: ["Your app", "Your server", "Model"],
  messages: [
    { from: 1, to: 2, title: "The conversation", lines: [`"What's new in asyncio?"`] },
    { from: 2, to: 1, title: "Tool call", lines: [`search_web("asyncio changes")`] },
    { from: 0, to: 1, title: "Run.steer", lines: ["run_id, user_id", `"Only Python 3.13"`] },
    { from: 1, to: 1, title: "Finishes the turn", lines: ["search_web returns", "Your message joins"] },
    { from: 1, to: 2, title: "Another turn", lines: ["…the conversation so far", `"Only Python 3.13"`] },
    { from: 2, to: 1, title: "Answer", lines: [`"In 3.13, asyncio…"`] },
  ],
};
