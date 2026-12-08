import * as stylex from "@stylexjs/stylex";

import { Box } from "@/ui/primitives/Box/Box";
import { SequenceLanes } from "@/ui/SequenceDiagram/SequenceLanes";
import { SequenceRow } from "@/ui/SequenceDiagram/SequenceRow";
import { space } from "@/ui/tokens/space.stylex";

/** How many lanes a diagram may have. */
export type LaneCount = 2 | 3 | 4;

/**
 * One message in a sequence: the lane it leaves (`from`) and the lane it
 * reaches (`to`), as indexes into the diagram's lanes, its title, and the lines
 * it carries. A message whose `from` and `to` are one lane is work done there.
 */
export type SequenceMessage = { from: number; to: number; title: string; lines: ReadonlyArray<string> };

/**
 * A sequence diagram: who talks to whom, top to bottom. Each lane is a dashed
 * lifeline under its name, the first at the left edge and the last at the
 * right; each message is a card on a rung between the two lanes it joins. It
 * reads as an ordered list, each message saying where it goes.
 */
export function SequenceDiagram({ label, lanes, messages }: { label: string; lanes: ReadonlyArray<string>; messages: ReadonlyArray<SequenceMessage> }) {
  const count = lanes.length as LaneCount;
  return (
    <Box as="figure" aria-label={label} paddingBlock="xs" xstyle={styles.figure}>
      <SequenceLanes lanes={lanes} />
      <Box as="ol" xstyle={styles.list}>
        {messages.map((message, index) => (
          <SequenceRow key={index} message={message} lanes={lanes} count={count} />
        ))}
      </Box>
    </Box>
  );
}

const styles = stylex.create({
  figure: { display: "grid", gap: space.sm, margin: 0 },
  list: { listStyle: "none", margin: 0, padding: 0 },
});
