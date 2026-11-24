import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** The heading over the grid. The title is narrower than itself, in its own size, so it breaks into even lines. */
export const styles = stylex.create({
  inner: { display: "flex", flexDirection: "column", gap: space.xxl },
  title: { display: "block", maxWidth: "11em", textWrap: "balance" },
});
