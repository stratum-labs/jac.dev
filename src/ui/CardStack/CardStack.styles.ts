import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** What `CardStack` draws with. */
export const styles = stylex.create({
  root: { position: "relative" },
  card: {
    position: "absolute",
    inset: 0,
    transformOrigin: "50% 0%",
  },
  layer: (z: number) => ({ zIndex: z }),
  content: { height: "100%" },
  behind: { filter: "saturate(0.6)" },
  peek: {
    position: "absolute",
    inset: 0,
    cursor: "pointer",
    borderRadius: radius.lg,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});
