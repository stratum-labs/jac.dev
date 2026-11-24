/** What a log line records: the app connecting, the call going out, its result back, or the run done. */
export type LogLevel = "conn" | "call" | "result" | "done";

/** One line of the service's log: the bridge frame it first shows in, when, what kind, and what it says. */
export type CloudLog = { from: number; time: string; level: LogLevel; message: string };

/** The agent's service's logs, a line per step of the client tool call. Sample data. */
export const cloudLogs: ReadonlyArray<CloudLog> = [
  { from: 0, time: "10:14:02", level: "conn", message: "desktop-app connected" },
  { from: 1, time: "10:14:03", level: "call", message: "str_replace → desktop-app" },
  { from: 4, time: "10:14:05", level: "result", message: "5_000 → 30_000" },
  { from: 5, time: "10:14:05", level: "done", message: "2.4s · 1,204 tokens" },
];
