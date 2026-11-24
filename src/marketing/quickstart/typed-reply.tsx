import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

/** The run's reply as far as it has streamed, a block caret blinking at its end. */
export function TypedReply({ children }: { children: string }) {
  return (
    <p {...stylex.props(styles.root)}>
      {children}
      <span aria-hidden {...stylex.props(styles.caret)} />
    </p>
  );
}

const blink = stylex.keyframes({
  "0%, 49%": { opacity: 1 },
  "50%, 100%": { opacity: 0 },
});

const styles = stylex.create({
  root: {
    marginTop: space.sm,
    color: color.ink,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.relaxed,
  },
  caret: {
    display: "inline-block",
    width: "0.55em",
    height: "1.1em",
    marginInlineStart: 2,
    verticalAlign: "text-bottom",
    backgroundColor: color.accent,
    animationName: blink,
    animationDuration: "1s",
    animationIterationCount: "infinite",
  },
});
