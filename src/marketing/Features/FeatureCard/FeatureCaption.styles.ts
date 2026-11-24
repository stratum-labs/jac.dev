import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Inset from the card's sides and foot, more once there is room. */
export const styles = stylex.create({
  inset: {
    paddingInline: { default: space.lg, [media.md]: space.xl },
    paddingBottom: { default: space.lg, [media.md]: space.xl },
  },
});
