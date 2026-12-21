import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/SequenceDiagram/SequenceRow.styles";
import { VisuallyHidden } from "@/ui/primitives/VisuallyHidden/VisuallyHidden";
import { laneColumns } from "@/ui/SequenceDiagram/laneColumns";
import { laneSpan } from "@/ui/SequenceDiagram/laneSpan";
import { SequenceCard } from "@/ui/SequenceDiagram/SequenceCard";
import type { LaneCount, SequenceMessage } from "@/ui/SequenceDiagram/SequenceDiagram";
import { SequenceRung } from "@/ui/SequenceDiagram/SequenceRung";

/** One message: the lifelines through its row, and its card, on a rung between its lanes or against the one lane it's done on. */
export function SequenceRow({ message, lanes, count }: { message: SequenceMessage; lanes: ReadonlyArray<string>; count: LaneCount }) {
  const { from, to, title, lines } = message;
  const { place, side } = laneSpan(from, to, count);
  return (
    <li {...stylex.props(laneColumns[count])}>
      {Array.from({ length: count - 1 }, (_, column) => (
        <span key={column} aria-hidden {...stylex.props(styles.base.lifeline, laneSpan(column, column + 1, count).place, column === count - 2 && styles.base.lastLifeline)} />
      ))}
      <div {...stylex.props(styles.base.message, place, styles.side[side])}>
        {from !== to && <SequenceRung toward={to > from ? "end" : "start"} />}
        <VisuallyHidden>{from === to ? `${lanes[from]}: ` : `${lanes[from]} to ${lanes[to]}: `}</VisuallyHidden>
        <SequenceCard title={title} lines={lines} />
      </div>
    </li>
  );
}
