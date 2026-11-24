import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The title over the questions on a phone; once there is room, a narrow title column beside a wide one of questions, ruled above. */
export const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "start",
    gap: space.xxl,
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 4fr) minmax(0, 7fr)" },
  },
  list: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
});
