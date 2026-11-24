import * as stylex from "@stylexjs/stylex";

import type { AdminRun } from "@/marketing/features/usage/admin-run";
import { RunAgentCell } from "@/marketing/features/usage/run-agent-cell";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/**
 * One run in the usage table: its id, the agent that ran, the customer it
 * ran for, its tokens, and its cost; lit while `fresh`, just landed. A
 * cursor target (`run-<id>`).
 */
export function AdminRunRow({
  run,
  fresh = false,
}: {
  run: AdminRun;
  fresh?: boolean;
}) {
  return (
    <div
      data-target={`run-${run.id}`}
      {...stylex.props(styles.root, fresh && styles.fresh)}
    >
      <span {...stylex.props(styles.id)}>{run.id}</span>
      <RunAgentCell agent={run.agent} />
      <span {...stylex.props(truncateStyles.line, styles.customer)}>{run.customer}</span>
      <span {...stylex.props(styles.tokens)}>{run.tokens}</span>
      <span {...stylex.props(styles.cost)}>{run.cost}</span>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    height: 36,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
    transitionProperty: "background-color",
    transitionDuration: duration.slow,
  },
  fresh: { backgroundColor: color.accentSoft },
  id: { width: 64, flexShrink: 0, color: color.inkMuted },
  customer: { flexGrow: 1, color: color.inkMuted },
  tokens: { color: color.inkSubtle },
  cost: { width: 56, flexShrink: 0, textAlign: "end", color: color.ink },
});
