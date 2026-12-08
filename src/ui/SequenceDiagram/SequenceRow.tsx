import * as stylex from "@stylexjs/stylex";

import { VisuallyHidden } from "@/ui/primitives/VisuallyHidden/VisuallyHidden";
import { laneColumns } from "@/ui/SequenceDiagram/laneColumns";
import { laneSpan } from "@/ui/SequenceDiagram/laneSpan";
import { SequenceCard } from "@/ui/SequenceDiagram/SequenceCard";
import type { LaneCount, SequenceMessage } from "@/ui/SequenceDiagram/SequenceDiagram";
import { SequenceRung } from "@/ui/SequenceDiagram/SequenceRung";
import { space } from "@/ui/tokens/space.stylex";
import { color } from "@/ui/tokens/color.stylex";

/** One message: the lifelines through its row, and its card, on a rung between its lanes or against the one lane it's done on. */
export function SequenceRow({ message, lanes, count }: { message: SequenceMessage; lanes: ReadonlyArray<string>; count: LaneCount }) {
  const { from, to, title, lines } = message;
  const { place, side } = laneSpan(from, to, count);
  return (
    <li {...stylex.props(laneColumns[count])}>
      {Array.from({ length: count - 1 }, (_, column) => (
        <span key={column} aria-hidden {...stylex.props(styles.lifeline, laneSpan(column, column + 1, count).place, column === count - 2 && styles.lastLifeline)} />
      ))}
      <div {...stylex.props(styles.message, place, sideStyles[side])}>
        {from !== to && <SequenceRung toward={to > from ? "end" : "start"} />}
        <VisuallyHidden>{from === to ? `${lanes[from]}: ` : `${lanes[from]} to ${lanes[to]}: `}</VisuallyHidden>
        <SequenceCard title={title} lines={lines} />
      </div>
    </li>
  );
}

const styles = stylex.create({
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
