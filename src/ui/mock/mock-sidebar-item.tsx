import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** One page in a mock app's sidebar. */
export type SidebarItem = { id: string; icon: ReactNode; label: string };

/** A sidebar page: its icon, and its name once the sidebar is wide enough; lit when open. */
export function MockSidebarItem({ item, active }: { item: SidebarItem; active: boolean }) {
  return (
    <span {...stylex.props(styles.root, active && styles.active)}>
      {item.icon}
      <span {...stylex.props(styles.label)}>{item.label}</span>
    </span>
  );
}

const styles = stylex.create({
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
