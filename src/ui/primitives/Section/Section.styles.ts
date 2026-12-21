import * as stylex from "@stylexjs/stylex";

import { layout } from "@/ui/tokens/layout.stylex";
import { space } from "@/ui/tokens/space.stylex";

const base = stylex.create({
  root: { position: "relative" },
  inner: {
    position: "relative",
    width: "100%",
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
});

const spacingStyles = stylex.create({
  none: { paddingBlock: space.none },
  compact: { paddingBlock: space.xxl },
  section: { paddingBlock: space.section },
});

/** What `Section` draws with: `base`, always, then a map per prop it takes (`spacing`), which types that prop. */
export const styles = { base, spacing: spacingStyles };
