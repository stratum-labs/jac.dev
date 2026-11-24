import * as stylex from "@stylexjs/stylex";

import { MockTableHead } from "@/ui/mock/mock-table-head";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The labels over the usage page's table of runs, ruled off from the chart above. */
export function RunsTableHead() {
  return (
    <MockTableHead xstyle={styles.root}>
      <span {...stylex.props(styles.run)}>Run</span>
      <span {...stylex.props(styles.customer)}>Agent · customer</span>
      <span>Tokens</span>
      <span {...stylex.props(styles.cost)}>Cost</span>
    </MockTableHead>
  );
}

const styles = stylex.create({
  root: {
    gap: space.sm,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.line,
  },
  run: { width: 64, flexShrink: 0 },
  customer: { flexGrow: 1 },
  cost: { width: 56, textAlign: "end" },
});
