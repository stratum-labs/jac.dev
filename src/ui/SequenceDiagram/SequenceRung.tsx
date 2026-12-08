import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** The dashed rung a message travels along, from one lifeline to the other: hollow where it leaves, filled where it arrives. */
export function SequenceRung({ toward }: { toward: "start" | "end" }) {
  return (
    <span aria-hidden {...stylex.props(styles.rung)}>
      <span {...stylex.props(styles.node, styles.atStart, toward === "start" && styles.arrives)} />
      <span {...stylex.props(styles.node, styles.atEnd, toward === "end" && styles.arrives)} />
    </span>
  );
}

const NODE = 7;

const styles = stylex.create({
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
