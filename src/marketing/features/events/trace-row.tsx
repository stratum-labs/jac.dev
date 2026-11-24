import * as stylex from "@stylexjs/stylex";

import type { TraceStep } from "@/marketing/features/events/chat-run";
import { TraceIcon } from "@/marketing/features/events/trace-icon";
import { TraceText } from "@/marketing/features/events/trace-text";
import { space } from "@/ui/tokens/space.stylex";

/** One step of the agent's trace: what it did, and on what site. */
export function TraceRow({ step }: { step: TraceStep }) {
  return (
    <div {...stylex.props(styles.root)}>
      <TraceIcon step={step.step} status={step.event.status} />
      <TraceText step={step} />
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    minHeight: 28,
    minWidth: 0,
  },
});
