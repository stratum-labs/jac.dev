import * as stylex from "@stylexjs/stylex";

import { MockTableHead } from "@/ui/mock/mock-table-head";
import { container } from "@/ui/tokens/container.stylex";

/** The labels over the tool calls table: who called it and how long it took only once there's room for them. */
export function CallsTableHead() {
  return (
    <MockTableHead xstyle={styles.root}>
      <span {...stylex.props(styles.tool)}>Tool</span>
      <span {...stylex.props(styles.input)}>Input</span>
      <span {...stylex.props(styles.wide, styles.agent)}>Agent</span>
      <span {...stylex.props(styles.wide, styles.took)}>Time</span>
      <span {...stylex.props(styles.cost)}>Cost</span>
    </MockTableHead>
  );
}

const styles = stylex.create({
  // In past the rows' chevrons, so each label sits over its column.
  root: { paddingInlineStart: 32 },
  tool: { width: 104, flexShrink: 0 },
  input: { flexGrow: 1 },
  wide: { display: { default: "none", [container.md]: "inline" } },
  agent: { width: 18 },
  took: { width: 44, textAlign: "end" },
  cost: { width: 48, textAlign: "end" },
});
