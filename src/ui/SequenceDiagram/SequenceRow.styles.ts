import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";
import { color } from "@/ui/tokens/color.stylex";

const base = stylex.create({
  lifeline: {
    gridRow: "1",
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "dashed",
    borderInlineStartColor: color.lineStrong,
  },
  lastLifeline: {
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "dashed",
    borderInlineEndColor: color.lineStrong,
  },
  message: {
    gridRow: "1",
    position: "relative",
    display: "flex",
    alignItems: "center",
    minWidth: 0,
    paddingBlock: space.sm,
  },
});

const sideStyles = stylex.create({
  start: { justifyContent: "flex-start" },
  center: { justifyContent: "center" },
  end: { justifyContent: "flex-end" },
});

/** What `SequenceRow` draws with: `base`, always, and `side`, which way it faces, as `laneSpan` reads it from the lanes. */
export const styles = { base, side: sideStyles };
