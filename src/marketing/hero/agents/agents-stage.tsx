"use client";

import { type ReactNode, useEffect, useState } from "react";

import { AgentKeys } from "@/marketing/hero/agents/agent-keys";
import type { AgentsOverlayProps } from "@/marketing/hero/agents/agents-overlay-props";
import { heroScene } from "@/marketing/hero/hero-scene";
import { SolidStage, type StageTones } from "@/ui/graphics/solid-stage/solid-stage";
import type { StagePulse } from "@/ui/graphics/solid-stage/stage-types";
import { useStageTrack } from "@/ui/graphics/solid-stage/tracking/use-stage-track";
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
  const [track, onTrack] = useStageTrack();
  const [focused, setFocused] = useState(-1);
  const [lingering, setLingering] = useState(-1);
  const [pulses, setPulses] = useState<ReadonlyArray<StagePulse>>([]);
  const hovered = track?.hovered ?? -1;
  const held = track?.held ?? -1;
  // A piece being turned stays picked; one the pointer has left lingers a moment.
  const picked = focused >= 0 ? focused : held >= 0 ? held : hovered;
  // Remembered as it is picked, during render, so it shows on the same frame.
  if (picked >= 0 && lingering !== picked) setLingering(picked);
  useEffect(() => {
    if (picked >= 0) return;
    const timer = setTimeout(() => setLingering(-1), LINGER_MS);
    return () => clearTimeout(timer);
  }, [picked]);

  const active = picked >= 0 ? picked : lingering;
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
        onTrack={onTrack}
        pulses={pulses}
      >
        {track && overlay({ track, active, onPulses: setPulses })}
      </SolidStage>
      <AgentKeys onPick={setFocused} />
    </>
  );
}
