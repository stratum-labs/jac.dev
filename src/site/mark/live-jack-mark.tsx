"use client";

import { useState } from "react";
import * as stylex from "@stylexjs/stylex";

import { JackMark } from "@/site/mark/jack-mark";
import { jackMarkSolid } from "@/site/mark/jack-mark-solid";
import { frontView } from "@/ui/graphics/solid-stage/camera/front-view";
import { rockingRotation } from "@/site/mark/rocking-rotation";
import { SolidStage, type StagePiece, type StageTones } from "@/ui/graphics/solid-stage/solid-stage";
import type { SchemeFinish } from "@/ui/graphics/solid-stage/stage-types";
import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";

/**
 * The hero's floating jack in miniature: black studio plastic rimmed in JAC's
 * sage on a light page; on a dark one, a gloss in the page's ink, so the mark
 * reads as the flat one does.
 */
const tones: StageTones = { body: color.ink, accent: color.accent, rim: color.accentGlow };
const finish: SchemeFinish = { light: "black-plastic-sage", dark: "gloss" };
/** It rocks gently about the logo's pose. It sits in a link, so it isn't dragged. */
const pieces: ReadonlyArray<StagePiece> = [
  { solid: jackMarkSolid.sdf, extent: jackMarkSolid.extent, tone: "body", pose: (time) => ({ rotation: rockingRotation(time, [0, 0, 0], 0.32) }), drag: "none" },
];
const view = frontView(jackMarkSolid.extent);
/**
 * The 3D view leaves room round the jack for it to turn in, so its canvas is
 * this much bigger than the flat mark to draw the jack at the same size.
 */
const ROOM = 1.25;

/**
 * The JAC mark as a small 3D jack, rocking slowly. The flat mark shows until
 * the jack's first frame is drawn (three.js loads after hydration), then makes way.
 */
export function LiveJackMark({ height = 20 }: { height?: number }) {
  const [shown, setShown] = useState(false);
  return (
    <span {...stylex.props(styles.root, styles.size(height))}>
      <JackMark height={height} xstyle={[styles.fade, shown && styles.gone]} />
      <SolidStage
        pieces={pieces}
        view={view}
        label={jackMarkSolid.label}
        tones={tones}
        bodyFinish={finish}
        resolution={48}
        onShown={() => setShown(true)}
        xstyle={[styles.stage, styles.stageSize(height * ROOM, (height * (ROOM - 1)) / 2), shown && styles.here]}
      />
    </span>
  );
}

const styles = stylex.create({
  root: { position: "relative", display: "block", flexShrink: 0 },
  size: (side: number) => ({ width: side, height: side }),
  fade: { transitionProperty: "opacity", transitionDuration: duration.base, transitionTimingFunction: easing.standard },
  gone: { opacity: 0 },
  stage: {
    position: "absolute",
    // Wider than its box, by design: the reset caps canvases at their box.
    maxWidth: "none",
    pointerEvents: "none",
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.standard,
  },
  stageSize: (side: number, overhang: number) => ({ width: side, height: side, top: -overhang, left: -overhang }),
  here: { opacity: 1 },
});
