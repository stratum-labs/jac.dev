import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

const base = stylex.create({
  root: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    height: 36,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
  },
  address: {
    paddingInline: space.sm,
    paddingBlock: 2,
    borderRadius: radius.pill,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
  },
});

const toneStyles = stylex.create({
  canvas: { borderBottomColor: color.line },
  inverse: { borderBottomColor: color.accentDeep },
});

const addressStyles = stylex.create({
  canvas: { backgroundColor: color.surface, color: color.inkSubtle },
  inverse: { backgroundColor: "transparent", color: color.accentCool },
});

/** What `MockWindowBar` draws with: `base`, always, then a map per prop it takes (`tone`, `address`), which types that prop. */
export const styles = { base, tone: toneStyles, address: addressStyles };
