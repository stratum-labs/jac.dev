import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { MockSidebarItem, type SidebarItem } from "@/ui/mock/mock-sidebar-item";
import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/**
 * A mock app's sidebar: its brand, then its pages, the one open lit. Icons
 * only until the nearest container is wide enough for their names, so give
 * the app's layout a `containerType`. A picture of one: nothing is focusable.
 */
export function MockSidebar({
  brand,
  items,
  active,
}: {
  brand: ReactNode;
  items: ReadonlyArray<SidebarItem>;
  active: string;
}) {
  return (
    <nav aria-hidden {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.brand)}>{brand}</span>
      {items.map((item) => (
        <MockSidebarItem key={item.id} item={item} active={item.id === active} />
      ))}
    </nav>
  );
}

const styles = stylex.create({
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
