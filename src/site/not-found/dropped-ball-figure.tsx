"use client";

import { notFoundScene } from "@/site/not-found/not-found-scene";
import { SolidStage, type StageTones } from "@/ui/graphics/solid-stage/solid-stage";
import { color } from "@/ui/tokens/color.stylex";

/** The jacks paint their own colours; the ball is sage, the rim light comes from the finish. */
const tones: StageTones = { body: color.figure, accent: color.figureAccent, rim: color.accentGlow };

/**
 * The dropped-ball scene. A client module because the pieces' poses are
 * functions, which cannot be passed from a Server Component.
 */
export function DroppedBallFigure() {
  const { pieces, view, floor, aspect, stillAt, label, finish } = notFoundScene;
  return (
    <SolidStage
      pieces={pieces}
      view={view}
      floor={floor}
      aspect={aspect}
      stillAt={stillAt}
      label={label}
      tones={tones}
      bodyFinish={finish}
    />
  );
}
