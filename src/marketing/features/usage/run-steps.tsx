import * as stylex from "@stylexjs/stylex";

import { landingRunLog } from "@/marketing/features/usage/landing-run-log";
import { RunStep } from "@/marketing/features/usage/run-step";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** Every step the landing run streamed, in order. */
export function RunSteps() {
  return (
    <ol {...stylex.props(styles.root)}>
      {landingRunLog.map((step) => (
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
