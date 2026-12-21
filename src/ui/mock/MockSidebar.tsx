import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockSidebar.styles";
import { MockSidebarItem, type SidebarItem } from "@/ui/mock/MockSidebarItem";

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
