import type { SequenceMessage } from "@/ui/SequenceDiagram/SequenceDiagram";

/** A tool call drawn as a sequence: what the diagram is of, its lanes left to right, and its messages top to bottom. */
export type ToolCallFlowData = { label: string; lanes: ReadonlyArray<string>; messages: ReadonlyArray<SequenceMessage> };

/**
 * How a call to each kind of tool travels, by name (`{{flow:your-tools}}` on a
 * page): one of your tools runs beside the run on your server; a client tool
 * goes out to your app, and the run waits for its result.
 */
export const toolCallFlows: Readonly<Record<string, ToolCallFlowData>> = {
  "your-tools": {
    label: "How a call to one of your tools runs",
    lanes: ["Your server", "Model"],
    messages: [
      { from: 0, to: 1, title: "The conversation, with your tools", lines: [`"Where's order A-1042?"`, "look_up_order(order_id)"] },
      { from: 1, to: 0, title: "Tool call", lines: [`look_up_order("A-1042")`] },
      { from: 0, to: 0, title: "Runs your handler", lines: [`"Shipped, arrives Thursday"`] },
      { from: 0, to: 1, title: "Tool result", lines: ["…the conversation so far", `"Shipped, arrives Thursday"`] },
      { from: 1, to: 0, title: "Answer", lines: [`"It shipped, and arrives Thursday."`] },
    ],
  },
  "client-tools": {
    label: "How a call to a client tool runs",
    lanes: ["Your app", "Your server", "Model"],
    messages: [
      { from: 1, to: 2, title: "The conversation, with your tools", lines: [`"Rename load to read_config"`, "str_replace(path, old, new)"] },
      { from: 2, to: 1, title: "Tool call", lines: [`str_replace("config.py", …)`] },
      { from: 1, to: 0, title: "client_tool event", lines: [`str_replace("config.py", …)`, "The run waits"] },
      { from: 0, to: 0, title: "Edits the file", lines: [`"Replaced 1 match"`] },
      { from: 0, to: 1, title: "Run.submit", lines: ["run_id, tool_call_id", `"Replaced 1 match"`] },
      { from: 1, to: 2, title: "Tool result", lines: ["…the conversation so far", `"Replaced 1 match"`] },
      { from: 2, to: 1, title: "Answer", lines: [`"Renamed it in config.py."`] },
    ],
  },
};
