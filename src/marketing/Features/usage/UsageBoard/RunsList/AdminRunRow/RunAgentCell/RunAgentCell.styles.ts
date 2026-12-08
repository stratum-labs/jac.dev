import * as stylex from "@stylexjs/stylex";

import { container } from "@/ui/tokens/container.stylex";

/** The agent's name shows once the table has room for it. */
export const styles = stylex.create({
  slug: { display: { default: "none", [container.md]: "inline" } },
});
