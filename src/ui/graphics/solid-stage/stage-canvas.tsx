import { sharePercent } from "@/ui/annotate/share-percent";
import type { ReactNode, RefObject } from "react";
import * as stylex from "@stylexjs/stylex";

import type { StageBleed } from "@/ui/graphics/solid-stage/stage-types";

type StageCanvasProps = {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  /** The frame the canvas sits in, which annotations lie over. */
  frameRef: RefObject<HTMLDivElement | null>;
  label: string;
  aspect: number;
  /** How far the canvas reaches past its frame, fading out, if it does. */
  bleed?: StageBleed;
  /** Annotations laid over the frame. */
  layer?: ReactNode;
  xstyle?: stylex.StyleXStyles;
};


/**
 * The canvas a stage draws on, in the page's layout at `aspect`: on its own,
 * in a frame for annotations to lie over, or spilling past that frame on the
 * sides `bleed` names, fading to nothing at its edges.
 */
export function StageCanvas({ canvasRef, frameRef, label, aspect, bleed, layer, xstyle }: StageCanvasProps) {
  if (!bleed && !layer)
    return <canvas ref={canvasRef} role="img" aria-label={label} {...stylex.props(styles.canvas, styles.aspect(aspect), xstyle)} />;
  if (!bleed)
    return (
      <div ref={frameRef} {...stylex.props(styles.frame, styles.aspect(aspect), xstyle)}>
        <canvas ref={canvasRef} role="img" aria-label={label} {...stylex.props(styles.canvas, styles.fill)} />
        {layer}
      </div>
    );
  // The frame keeps its place and size in the layout; the canvas spills past it.
  const { left, right, top, bottom } = bleed;
  const across = 1 + left + right;
  const down = 1 + top + bottom;
  const mask = [
    `linear-gradient(to right, transparent, black ${sharePercent(left / across)}, black ${sharePercent((1 + left) / across)}, ${right ? "transparent" : "black"})`,
    `linear-gradient(to bottom, transparent, black ${sharePercent(top / down)}, black ${sharePercent((1 + top) / down)}, ${bottom ? "transparent" : "black"})`,
  ].join(", ");
  return (
    <div ref={frameRef} {...stylex.props(styles.frame, styles.aspect(aspect), xstyle)}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        {...stylex.props(styles.spill, styles.spillBy(sharePercent(-top), sharePercent(-left), sharePercent(across), sharePercent(down)), styles.fade(mask))}
      />
      {layer}
    </div>
  );
}

const styles = stylex.create({
  canvas: { display: "block", width: "100%" },
  aspect: (ratio: number) => ({ aspectRatio: ratio }),
  frame: { position: "relative", width: "100%" },
  // Its frame's whole box, which sets the shape: a canvas left to size itself keeps its own.
  fill: { height: "100%" },
  // Wider than its box, by design: the reset caps canvases at their box.
  spill: { position: "absolute", display: "block", maxWidth: "none" },
  // A canvas keeps its own size when placed by its edges, so it is sized outright.
  spillBy: (top: string, left: string, width: string, height: string) => ({ top, left, width, height }),
  // Fades from nothing at the canvas's edges to full at the frame's, on every side that spills.
  fade: (image: string) => ({ maskImage: image, maskComposite: "intersect" }),
});
