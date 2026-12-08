import type { SequenceMessage } from "@/ui/SequenceDiagram/SequenceDiagram";

/** A tool call drawn as a sequence: what the diagram is of, its lanes left to right, and its messages top to bottom. */
export type ToolCallFlowData = { label: string; lanes: ReadonlyArray<string>; messages: ReadonlyArray<SequenceMessage> };
