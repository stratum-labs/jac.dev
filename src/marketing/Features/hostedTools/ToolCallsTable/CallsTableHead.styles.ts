import * as stylex from "@stylexjs/stylex";

import { container } from "@/ui/tokens/container.stylex";

/** The head is set in past the rows' chevrons, so each label sits over its column; who and how long show once there's room. */
export const styles = stylex.create({
  head: { paddingInlineStart: 32 },
  input: { flexGrow: 1 },
  wide: { display: { default: "none", [container.md]: "block" } },
});
