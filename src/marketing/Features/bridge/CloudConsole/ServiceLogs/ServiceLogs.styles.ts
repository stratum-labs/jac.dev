import * as stylex from "@stylexjs/stylex";

import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A terminal's log: small mono type, its lines two pixels apart. */
export const styles = stylex.create({
  log: { gap: 2, fontFamily: fontFamily.mono, fontSize: fontSize.xs },
});
