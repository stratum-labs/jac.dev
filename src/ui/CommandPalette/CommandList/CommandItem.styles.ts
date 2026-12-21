import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `CommandItem` draws with. */
export const styles = stylex.create({
  item: {
    display: "block",
    paddingBlock: space.xs,
    paddingInline: space.sm,
    borderRadius: radius.md,
    color: color.ink,
    textDecoration: "none",
    scrollMarginBlock: space.xs,
    cursor: "pointer",
    outline: "none",
  },
  highlighted: { backgroundColor: color.surfaceRaised },
});
