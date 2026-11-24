import * as stylex from "@stylexjs/stylex";

import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The region shows once the console has room; the running chip sits at the bar's far end. */
export const styles = stylex.create({
  bar: { paddingInline: space.md },
  region: { display: { default: "none", [container.md]: "inline" } },
  running: { marginInlineStart: "auto" },
});
