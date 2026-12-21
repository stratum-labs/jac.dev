import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/SequenceDiagram/SequenceRung.styles";

/** The dashed rung a message travels along, from one lifeline to the other: hollow where it leaves, filled where it arrives. */
export function SequenceRung({ toward }: { toward: "start" | "end" }) {
  return (
    <span aria-hidden {...stylex.props(styles.rung)}>
      <span {...stylex.props(styles.node, styles.atStart, toward === "start" && styles.arrives)} />
      <span {...stylex.props(styles.node, styles.atEnd, toward === "end" && styles.arrives)} />
    </span>
  );
}
