import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** The frame scrolls sideways when the table runs wider; cells sit on a common top line, padded like a list's rows. */
export const styles = stylex.create({
  frame: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  cell: { paddingBlock: space.sm, paddingInline: space.md, verticalAlign: "top", textAlign: "start" },
});
