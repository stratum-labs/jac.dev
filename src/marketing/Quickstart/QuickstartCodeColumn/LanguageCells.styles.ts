import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";

/** A language's name shows beside its mark once the card has room. */
export const styles = stylex.create({
  label: { display: { default: "none", [media.sm]: "inline" } },
});
