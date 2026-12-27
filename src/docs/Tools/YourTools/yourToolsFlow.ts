import type { ToolCallFlowData } from "@/docs/md/primitives/ToolCallFlow/ToolCallFlowData";

/** How a call to one of your tools travels: it runs beside the run, on your server. */
export const yourToolsFlow: ToolCallFlowData = {
  label: "How a call to one of your tools runs",
  lanes: ["Your server", "Model"],
  messages: [
    { from: 0, to: 1, title: "The conversation, with your tools", lines: [`"Where's order A-1042?"`, "look_up_order(order_id)"] },
    { from: 1, to: 0, title: "Tool call", lines: [`look_up_order("A-1042")`] },
    { from: 0, to: 0, title: "Runs your function", lines: [`"Shipped, arrives Thursday"`] },
    { from: 0, to: 1, title: "Tool result", lines: ["…the conversation so far", `"Shipped, arrives Thursday"`] },
    { from: 1, to: 0, title: "Answer", lines: [`"It shipped, and arrives Thursday."`] },
  ],
};
