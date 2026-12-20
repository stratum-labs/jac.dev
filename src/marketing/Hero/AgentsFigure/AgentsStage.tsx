"use client";

import { type ReactNode, useEffect, useState } from "react";

import { AgentFocusButtons } from "@/marketing/Hero/AgentsFigure/AgentFocusButtons";
import type { AgentsOverlayProps } from "@/marketing/Hero/AgentsFigure/AgentsOverlayProps";
import { heroScene } from "@/marketing/Hero/heroScene";
import { SolidStage, type StageTones } from "@/ui/graphics/SolidStage/SolidStage";
import type { StagePulse } from "@/ui/graphics/SolidStage/stageTypes";
import { useStageTracker } from "@/ui/graphics/SolidStage/tracking/useStageTracker";
import { color } from "@/ui/tokens/color.stylex";

const tones: StageTones = { body: color.figure, accent: color.figureAccent, rim: color.accentGlow };

/**
 * How long a piece stays picked once the pointer leaves it, so crossing the
 * floor between pieces does not flicker.
 */
const LINGER_MS = 1400;

/**
 * The hero's jacks and ball, with `overlay` drawn over them: hovering a
 * piece (or tapping it, or focusing its key) picks it, for the overlay to
 * show, and the overlay can pulse the floor under a piece.
 */
export function AgentsStage({ overlay }: { overlay: (props: AgentsOverlayProps) => ReactNode }) {
  const { pieces, view, floor, bleed, aspect, stillAt, label, finish } = heroScene;
  const [tracker, track] = useStageTracker();
  const [focused, setFocused] = useState<number>();
  const [lingering, setLingering] = useState<number>();
  const [pulses, setPulses] = useState<ReadonlyArray<StagePulse>>([]);
  // A piece being turned stays picked; one the pointer has left lingers a moment.
  const picked = focused ?? track.held ?? track.hovered;
  // Remembered as it is picked, during render, so it shows on the same frame.
  if (picked !== undefined && lingering !== picked) setLingering(picked);
  useEffect(() => {
    if (picked !== undefined) return;
    const timer = setTimeout(() => setLingering(undefined), LINGER_MS);
    return () => clearTimeout(timer);
  }, [picked]);

  const active = picked ?? lingering;
  return (
    <>
      <SolidStage
        pieces={pieces}
        view={view}
        floor={floor}
        bleed={bleed}
        aspect={aspect}
        stillAt={stillAt}
        label={label}
        tones={tones}
        bodyFinish={finish}
        tracker={tracker}
        pulses={pulses}
      >
        {track.placed && overlay({ tracker, active, onPulses: setPulses })}
      </SolidStage>
      <AgentFocusButtons onPick={setFocused} />
    </>
  );
}
