import * as stylex from "@stylexjs/stylex";

import { StatusMark } from "@/marketing/quickstart/status-mark";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/** The output card's title: whether the run is still going or done, and "Output". */
export function OutputTitle({ finished }: { finished: boolean }) {
  return (
    <span {...stylex.props(styles.root)}>
      <StatusMark status={finished ? "done" : "running"} />
      Output
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    color: color.ink,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
});
