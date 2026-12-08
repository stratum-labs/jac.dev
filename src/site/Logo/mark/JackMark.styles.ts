import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/** The mark is a block that keeps its size in a row; its arms are filled and stroked in ink, its hub and ends filled. */
export const styles = stylex.create({
  mark: { display: "block", flexShrink: 0 },
  fill: { fill: color.ink },
  shape: { fill: color.ink, stroke: color.ink },
});
