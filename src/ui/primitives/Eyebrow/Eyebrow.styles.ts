import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, letterSpacing } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
  },
});

const toneStyles = stylex.create({
  muted: { color: color.inkMuted },
  accent: { color: color.accent },
});

/** What `Eyebrow` draws with: `base`, always, then a map per prop it takes (`tone`), which types that prop. */
export const styles = { base, tone: toneStyles };
