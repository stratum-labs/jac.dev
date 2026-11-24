import * as stylex from "@stylexjs/stylex";

import type { CloudLog } from "@/marketing/features/bridge/cloud-logs";
import { fillStyles } from "@/ui/styles/fill-styles";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontWeight } from "@/ui/tokens/typography.stylex";

/** How each kind of log line's badge is filled. */
const levelFills = {
  conn: "neutral",
  call: "inverse",
  result: "accentSoft",
  done: "accent",
} as const satisfies Record<CloudLog["level"], keyof typeof fillStyles>;

/** One line of the service's log: when, a badge for its kind, and what it says. */
export function LogLine({ log }: { log: CloudLog }) {
  return (
    <span {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.time)}>{log.time}</span>
      <span {...stylex.props(styles.level, fillStyles[levelFills[log.level]])}>{log.level}</span>
      <span {...stylex.props(truncateStyles.line, styles.message)}>{log.message}</span>
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 22,
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  time: { flexShrink: 0, color: color.inkSubtle },
  level: {
    flexShrink: 0,
    width: 52,
    paddingBlock: 1,
    borderRadius: radius.sm,
    textAlign: "center",
    textTransform: "uppercase",
    fontWeight: fontWeight.medium,
  },
  message: { color: color.ink },
});
