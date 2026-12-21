import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";

const base = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.lg,
    boxShadow: shadow.card,
  },
  body: { position: "relative", display: "flex", flexDirection: "column", flexGrow: 1, minHeight: 0 },
});

const toneStyles = stylex.create({
  canvas: { borderColor: color.line, backgroundColor: color.canvas },
  inverse: { borderColor: color.inverse, backgroundColor: color.inverse, color: color.inverseInk },
});

/** What `MockWindow` draws with: `base`, always, then a map per prop it takes (`tone`), which types that prop. */
export const styles = { base, tone: toneStyles };
