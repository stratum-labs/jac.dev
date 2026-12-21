import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

const NODE = 7;

/** What `SequenceRung` draws with. */
export const styles = stylex.create({
  rung: {
    position: "absolute",
    insetInline: 0,
    top: "50%",
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: color.lineStrong,
  },
  node: {
    position: "absolute",
    top: -(NODE + 1) / 2,
    width: NODE,
    height: NODE,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.inkSubtle,
    backgroundColor: color.canvas,
  },
  atStart: { insetInlineStart: -(NODE - 1) / 2 },
  atEnd: { insetInlineEnd: -(NODE - 1) / 2 },
  arrives: { backgroundColor: color.inkSubtle },
});
