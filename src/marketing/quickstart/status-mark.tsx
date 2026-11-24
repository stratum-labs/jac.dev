import * as stylex from "@stylexjs/stylex";

import type { EventStatus } from "@/sdk/events/run-event";
import { color } from "@/ui/tokens/color.stylex";

const pulse = stylex.keyframes({
  "0%": { transform: "scale(1)", opacity: 1 },
  "70%": { transform: "scale(2.4)", opacity: 0 },
  "100%": { transform: "scale(2.4)", opacity: 0 },
});

/** Pulsing dot while an event runs, solid check-dot once it is done. */
export function StatusMark({ status }: { status: EventStatus }) {
  return (
    <span aria-label={status} role="img" {...stylex.props(styles.root)}>
      {status === "running" && <span aria-hidden {...stylex.props(styles.ring)} />}
      <span aria-hidden {...stylex.props(styles.dot, status === "done" && styles.done)} />
    </span>
  );
}

const styles = stylex.create({
  root: { position: "relative", display: "grid", placeItems: "center", width: 10, height: 10, flexShrink: 0 },
  dot: { width: 6, height: 6, borderRadius: "50%", backgroundColor: color.accent },
  done: { backgroundColor: color.accentDeep },
  ring: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: "50%",
    backgroundColor: color.accent,
    animationName: pulse,
    animationDuration: "1.4s",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-out",
  },
});
