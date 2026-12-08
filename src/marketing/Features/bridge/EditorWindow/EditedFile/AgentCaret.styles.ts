import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const blink = stylex.keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.35 },
});

/**
 * A two-pixel caret, blinking, a line tall; its name flies above it like a
 * collaborator's, its corner at the caret squared off. Both are tinted in the
 * model's own colour, which the tokens do not hold.
 */
export const styles = stylex.create({
  caret: {
    position: "relative",
    display: "inline-block",
    width: 2,
    height: 15,
    marginInlineStart: 1,
    verticalAlign: "middle",
    animationName: blink,
    animationDuration: "1s",
    animationIterationCount: "infinite",
  },
  flag: {
    position: "absolute",
    bottom: "100%",
    left: 0,
    paddingInline: space.xxs,
    borderRadius: radius.sm,
    borderEndStartRadius: 0,
    color: color.inverseInk,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    lineHeight: 1.4,
    whiteSpace: "nowrap",
  },
  tint: (backgroundColor: string) => ({ backgroundColor }),
});
