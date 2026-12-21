import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/** What `MockSidebar` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    gap: 2,
    width: { default: 44, [container.md]: 148 },
    padding: space.xs,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    backgroundColor: color.surface,
    color: color.inkMuted,
    fontSize: fontSize.xs,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 28,
    marginBottom: space.xs,
    paddingInline: { default: 0, [container.md]: space.xxs },
    justifyContent: { default: "center", [container.md]: "flex-start" },
    color: color.ink,
    fontWeight: fontWeight.semibold,
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
});
