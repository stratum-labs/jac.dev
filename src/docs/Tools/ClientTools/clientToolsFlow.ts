import type { ToolCallFlowData } from "@/docs/md/primitives/ToolCallFlow/ToolCallFlowData";

/** How a call to a client tool travels: out to your app, the run waiting, and back through `Run.submit`. */
export const clientToolsFlow: ToolCallFlowData = {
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
};
