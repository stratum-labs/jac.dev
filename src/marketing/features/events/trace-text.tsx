import * as stylex from "@stylexjs/stylex";

import type { TraceStep } from "@/marketing/features/events/chat-run";
import { SiteFavicon } from "@/marketing/features/sites/site-favicon";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const breathe = stylex.keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.45 },
});

/** A trace step's words on one line: its label (breathing while it runs), the site it's on, and its detail. */
export function TraceText({ step }: { step: TraceStep }) {
  return (
    <span {...stylex.props(truncateStyles.line, styles.root)}>
      <span {...stylex.props(styles.label, step.event.status === "running" && styles.running)}>{step.event.label}</span>
      {step.site && (
        <span {...stylex.props(styles.site)}>
          <SiteFavicon site={step.site} />
        </span>
      )}
      {step.event.detail && <span {...stylex.props(styles.detail)}> {step.event.detail}</span>}
    </span>
  );
}

const styles = stylex.create({
  root: { flexGrow: 1, fontSize: fontSize.sm },
  label: { color: color.ink, fontWeight: fontWeight.medium },
  running: {
    color: color.accent,
    animationName: breathe,
    animationDuration: "1.6s",
    animationIterationCount: "infinite",
  },
  detail: { color: color.inkMuted },
  site: { marginInlineStart: space.xs },
});
