import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Centred down the panel, inset more from its sides once there is room. */
export const styles = stylex.create({
  column: { alignSelf: "center", paddingInline: { default: space.lg, [media.md]: space.xl } },
});
