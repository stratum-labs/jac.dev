import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";

/** What `CommandFooter` draws with. */
export const styles = stylex.create({
  hints: { display: { default: "none", [media.sm]: "flex" } },
});
