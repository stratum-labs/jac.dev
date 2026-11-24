import * as stylex from "@stylexjs/stylex";

import { StatusMark } from "@/marketing/quickstart/status-mark";
import type { RunEvent } from "@/sdk/events/run-event";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type EventRowProps = {
  event: RunEvent;
  /** Show the raw event kind on the right. */
  showKind?: boolean;
  xstyle?: stylex.StyleXStyles;
};

/** One streamed event, drawn the way an app built on JAC would render it. */
export function EventRow({ event, showKind = true, xstyle }: EventRowProps) {
  return (
    <div {...stylex.props(styles.root, xstyle)}>
      <StatusMark status={event.status} />
      <span {...stylex.props(styles.label)}>{event.label}</span>
      {event.detail && <span {...stylex.props(truncateStyles.line, styles.detail)}>{event.detail}</span>}
      {showKind && <span {...stylex.props(styles.kind)}>{event.kind}</span>}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    minWidth: 0,
    minHeight: 36,
  },
  label: { flexShrink: 0, color: color.ink, fontSize: fontSize.sm, fontWeight: fontWeight.medium },
  detail: {
    color: color.inkMuted,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
  kind: {
    marginInlineStart: "auto",
    paddingInlineStart: space.sm,
    flexShrink: 0,
    color: color.inkSubtle,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});

