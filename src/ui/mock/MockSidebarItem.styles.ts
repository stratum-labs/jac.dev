import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** What `MockSidebarItem` draws with. */
export const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: { default: "center", [container.md]: "flex-start" },
    gap: space.xs,
    height: 28,
    paddingInline: { default: 0, [container.md]: space.xs },
    borderRadius: radius.md,
    whiteSpace: "nowrap",
  },
  active: { backgroundColor: color.surfaceRaised, color: color.ink },
  label: { display: { default: "none", [container.md]: "inline" } },
});
