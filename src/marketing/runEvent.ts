/**
 * The SDK's stream events, as the site shows them. Mirrors the SDK's `kind`,
 * `label`, `detail`, and `status` fields so the marketing UI speaks its language.
 */
export type EventKind = "thinking" | "tool_call" | "tool_result" | "client_tool" | "text" | "finished";

export type EventStatus = "running" | "done";

export type RunEvent = {
  kind: EventKind;
  label: string;
  detail?: string;
  status: EventStatus;
};
