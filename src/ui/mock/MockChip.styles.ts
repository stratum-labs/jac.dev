import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    height: 24,
    paddingInline: space.xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.pill,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: duration.base,
  },
});

const toneStyles = stylex.create({
  neutral: { borderColor: color.line, backgroundColor: color.canvas, color: color.inkMuted },
  accent: { borderColor: color.accentSoft, backgroundColor: color.accentSoft, color: color.accent },
});

/** What `MockChip` draws with: `base`, always, then a map per prop it takes (`tone`), which types that prop. */
export const styles = { base, tone: toneStyles };
