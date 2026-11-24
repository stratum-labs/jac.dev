/** The connected app's status, as its chip shows it. */
export type BridgeStatus = { label: string; status: "idle" | "running" | "done" };

/** What is on the wire: nothing, the tool call going out, or its result coming back. */
type Packet = "none" | "request" | "result";

/** The line the tool edits: untouched, being replaced, or replaced. */
export type EditState = "before" | "replacing" | "after";

type BridgeFrame = {
  /** What the agent is doing, under its container. */
  agent: string;
  client: BridgeStatus;
  packet: Packet;
  edit: EditState;
};

const connected: BridgeStatus = { label: "Connected", status: "idle" };
const running: BridgeStatus = { label: "Running str_replace", status: "running" };
const replaced: BridgeStatus = { label: "Replaced", status: "done" };

/**
 * One client tool call across the bridge: the agent on your server calls
 * `str_replace`, the call travels down to the connected app, the app edits
 * its own file, and the result travels back up so the run carries on.
 */
export const bridgeRun: { frameMs: number; frames: ReadonlyArray<BridgeFrame> } = {
  /** How long each frame of the call holds, so every window of it keeps the same beat. */
  frameMs: 1300,
  frames: [
    { agent: "Thinking", client: connected, packet: "none", edit: "before" },
    { agent: "Calling tool", client: connected, packet: "request", edit: "before" },
    { agent: "Waiting", client: running, packet: "none", edit: "replacing" },
    { agent: "Waiting", client: running, packet: "none", edit: "after" },
    { agent: "Got result", client: replaced, packet: "result", edit: "after" },
    { agent: "Done", client: replaced, packet: "none", edit: "after" },
    { agent: "Done", client: replaced, packet: "none", edit: "after" },
  ],
};
