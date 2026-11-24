import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** On a phone the deck sits inside the panel, inset; once there is room it rises `peek` above it and runs to its foot. */
export const styles = stylex.create({
  column: { minHeight: { default: 400, [media.md]: 0 } },
  deck: (peek: number) => ({
    position: "absolute",
    top: { default: space.lg, [media.md]: -peek },
    bottom: 0,
    left: { default: space.md, [media.md]: 0 },
    right: { default: space.md, [media.md]: space.xxl },
  }),
});
