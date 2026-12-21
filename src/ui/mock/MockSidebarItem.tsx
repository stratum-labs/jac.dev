import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockSidebarItem.styles";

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
