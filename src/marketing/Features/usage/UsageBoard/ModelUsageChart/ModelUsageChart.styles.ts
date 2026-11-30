import * as stylex from "@stylexjs/stylex";

import { radius } from "@/ui/tokens/radius.stylex";

/**
 * A day's bar grows from the floor, its models' parts stacked up from the
 * bottom two pixels apart, each a share of the chart's height in its model's
 * colour, which the tokens do not hold. Past days sit back, so today's bar
 * reads first.
 */
export const styles = stylex.create({
  column: {
    display: "flex",
    flexDirection: "column-reverse",
    flexGrow: 1,
    height: "100%",
    justifyContent: "flex-start",
    gap: 2,
    transformOrigin: "bottom",
  },
  past: { opacity: 0.55 },
  part: { borderRadius: radius.sm },
  size: (percent: number, backgroundColor: string) => ({
    height: `${percent}%`,
    backgroundColor,
  }),
});
