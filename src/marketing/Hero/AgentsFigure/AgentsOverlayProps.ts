import type { StagePulse, StageTrack } from "@/ui/graphics/SolidStage/stageTypes";

/** What an overlay on the hero's agents gets: where everything is, which piece is picked, if any, and a way to pulse the floor under a piece. */
export type AgentsOverlayProps = {
  track: StageTrack;
  active?: number;
  onPulses: (pulses: ReadonlyArray<StagePulse>) => void;
};
