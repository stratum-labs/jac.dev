import * as stylex from "@stylexjs/stylex";

import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A dev tool's panel: small mono type, its fields set two pixels apart. */
export const styles = stylex.create({
  panel: { gap: 2, fontFamily: fontFamily.mono, fontSize: fontSize.xs },
});
