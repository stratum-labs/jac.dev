import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** A row's whole width takes the click, its arrow at the far end. */
export const styles = stylex.create({
  link: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: space.sm, paddingBlock: space.sm },
});
