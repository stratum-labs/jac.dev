import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** How far the code rises above the panel on wide screens, in px: the site's quick start's rise, so the two read alike. */
const RISE = 72;

/**
 * The panel keeps room above itself for the code to rise into, and clips only
 * its foot, rounded. The code runs past the foot by its card's corner and
 * border, so its own bottom edge never shows and it runs into the panel's, as
 * the site's deck does, while the last line still scrolls into view. On a
 * phone the code column holds the code inset, under the words.
 */
export const styles = stylex.create({
  panel: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.lg]: "minmax(0, 1fr) minmax(0, 1.4fr)" },
    minHeight: { default: null, [media.lg]: 420 },
    marginTop: { default: space.none, [media.lg]: RISE },
    clipPath: `inset(-400px -400px 0 -400px round 0 0 ${radius.xl} ${radius.xl})`,
  },
  copy: { alignSelf: "center", padding: { default: space.lg, [media.md]: space.xl } },
  codeColumn: { position: "relative", minHeight: { default: 380, [media.lg]: 0 } },
  // One cell the size of the box, so the card fills it and scrolls both ways, even with a tab panel between them.
  code: {
    display: "grid",
    gridTemplateRows: "minmax(0, 1fr)",
    gridTemplateColumns: "minmax(0, 1fr)",
    position: "absolute",
    top: { default: space.none, [media.lg]: -RISE },
    bottom: `calc(-1 * (${radius.lg} + 1px))`,
    left: { default: space.md, [media.lg]: space.none },
    right: { default: space.md, [media.lg]: space.xl },
  },
});
