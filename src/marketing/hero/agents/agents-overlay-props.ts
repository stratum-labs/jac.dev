import type { StagePulse, StageTrack } from "@/ui/graphics/solid-stage/stage-types";

/** What an overlay on the hero's agents gets: where everything is, which piece is picked (-1 for none), and a way to pulse the floor under a piece. */
export type AgentsOverlayProps = {
  track: StageTrack;
  active: number;
  onPulses: (pulses: ReadonlyArray<StagePulse>) => void;
};
