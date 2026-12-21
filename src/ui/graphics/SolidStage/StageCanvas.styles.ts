import * as stylex from "@stylexjs/stylex";

/** What `StageCanvas` draws with. */
export const styles = stylex.create({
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
