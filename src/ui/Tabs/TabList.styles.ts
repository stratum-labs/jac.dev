import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

const base = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
  },
});

const toneStyles = stylex.create({
  default: { backgroundColor: color.surface, borderColor: color.line, gap: space.none },
  // Flush cells filling a card header, divided by hairlines.
  cells: {
    alignSelf: "stretch",
    gap: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
  },
});

/** What `TabList` draws with: `base`, always, then a map per prop it takes (`tone`), which types that prop. */
export const styles = { base, tone: toneStyles };
