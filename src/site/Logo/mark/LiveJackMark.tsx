"use client";

import { useState } from "react";

import { JackMark } from "@/site/Logo/mark/JackMark";
import { styles } from "@/site/Logo/mark/LiveJackMark.styles";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { frontView } from "@/ui/graphics/SolidStage/camera/frontView";
import { rockingRotation } from "@/site/Logo/mark/rockingRotation";
import { SolidStage, type StagePiece, type StageTones } from "@/ui/graphics/SolidStage/SolidStage";
import type { SchemeFinish } from "@/ui/graphics/SolidStage/stageTypes";
import { Box } from "@/ui/primitives/Box/Box";
import { color } from "@/ui/tokens/color.stylex";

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
    <Box as="span" position="relative" width={height} height={height} fixed xstyle={styles.mark}>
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
    </Box>
  );
}
