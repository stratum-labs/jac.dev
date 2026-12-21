import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

/** What `DisclosurePanel` draws with. */
export const styles = stylex.create({
  // Base UI measures the open panel into --collapsible-panel-height, so the height can transition.
  root: {
    overflow: "hidden",
    height: "var(--collapsible-panel-height)",
    opacity: 1,
    transitionProperty: "height, opacity",
    transitionDuration: duration.base,
    transitionTimingFunction: easing.exit,
  },
  shut: { height: 0, opacity: 0 },
  body: {
    paddingBottom: space.lg,
    maxWidth: "64ch",
    color: color.inkMuted,
    fontSize: fontSize.md,
    lineHeight: lineHeight.relaxed,
  },
});
