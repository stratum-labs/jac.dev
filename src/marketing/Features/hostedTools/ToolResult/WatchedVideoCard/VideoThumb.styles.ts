import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** A widescreen frame with the mark at its centre; the length sits in its bottom corner. */
export const styles = stylex.create({
  frame: { display: "grid", placeItems: "center", aspectRatio: "16 / 9" },
  length: { position: "absolute", right: space.xxs, bottom: space.xxs },
});
