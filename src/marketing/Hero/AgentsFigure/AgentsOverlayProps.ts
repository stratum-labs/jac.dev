import type { StagePulse } from "@/ui/graphics/SolidStage/stageTypes";
import type { StageTracker } from "@/ui/graphics/SolidStage/tracking/StageTracker";

/** What an overlay on the hero's agents gets: the tracker that says where everything is, which piece is picked, if any, and a way to pulse the floor under a piece. */
export type AgentsOverlayProps = {
  tracker: StageTracker;
  active?: number;
  onPulses: (pulses: ReadonlyArray<StagePulse>) => void;
};
