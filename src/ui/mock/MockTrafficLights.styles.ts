import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

const base = stylex.create({
  root: { display: "flex", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
});

const toneStyles = stylex.create({
  canvas: { backgroundColor: color.lineStrong },
  inverse: { backgroundColor: color.accentDeep },
});

/** What `MockTrafficLights` draws with: `base`, always, then a map per prop it takes (`tone`), which types that prop. */
export const styles = { base, tone: toneStyles };
