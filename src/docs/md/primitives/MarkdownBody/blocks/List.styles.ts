import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** A list keeps its markers, which the reset takes off, set in from the text around it. */
export const styles = stylex.create({
  list: { paddingInlineStart: space.lg },
  numbered: { listStyleType: "decimal" },
  bulleted: { listStyleType: "disc" },
});
