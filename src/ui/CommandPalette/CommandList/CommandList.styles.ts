import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** What `CommandList` draws with. */
export const styles = stylex.create({
  column: { display: "flex", flexDirection: "column", minHeight: 0 },
  list: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: space.xs,
    scrollPaddingBlock: space.xs,
    outline: "none",
  },
});
