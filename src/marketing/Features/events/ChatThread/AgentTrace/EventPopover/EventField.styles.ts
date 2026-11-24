import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** The lit wash reaches a hair past the text on each side, so the text itself stays in line with the rest. */
export const styles = stylex.create({
  field: { marginInline: `calc(-1 * ${space.xxs})`, whiteSpace: "nowrap" },
});
