import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** Inset from the window's sides and foot, flush under the thread. */
export const styles = stylex.create({
  box: { marginInline: space.sm, marginBottom: space.sm },
});
