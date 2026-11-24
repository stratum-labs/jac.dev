import * as stylex from "@stylexjs/stylex";

import { liveRunLog } from "@/marketing/features/usage/live-run-log";
import { RunStep } from "@/marketing/features/usage/run-step";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** Every step the live run streamed, in order. */
export function RunSteps() {
  return (
    <ol {...stylex.props(styles.root)}>
      {liveRunLog.map((step) => (
        <RunStep key={step.label} label={step.label} detail={step.detail} />
      ))}
    </ol>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontSize: fontSize.xs,
  },
});
