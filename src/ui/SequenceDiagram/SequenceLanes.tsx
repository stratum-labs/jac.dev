import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/Text/Text";
import { laneColumns } from "@/ui/SequenceDiagram/laneColumns";
import { laneSpan } from "@/ui/SequenceDiagram/laneSpan";
import type { LaneCount } from "@/ui/SequenceDiagram/SequenceDiagram";

/** The lanes' names, each over its lifeline: the first flush left, the last flush right, any between centred on theirs. */
export function SequenceLanes({ lanes }: { lanes: ReadonlyArray<string> }) {
  const count = lanes.length as LaneCount;
  return (
    <div aria-hidden {...stylex.props(laneColumns[count])}>
      {lanes.map((lane, index) => {
        const { place, side } = laneSpan(index, index, count);
        return (
          <Text key={lane} size="xs" tone="muted" mono caps xstyle={[styles.name, place, sideStyles[side]]}>
            {lane}
          </Text>
        );
      })}
    </div>
  );
}

const styles = stylex.create({
  name: { gridRow: "1", whiteSpace: "nowrap" },
});

const sideStyles = stylex.create({
  start: { justifySelf: "start" },
  center: { justifySelf: "center" },
  end: { justifySelf: "end" },
});
