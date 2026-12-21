import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Box } from "@/ui/primitives/Box/Box";
import { styles } from "@/ui/primitives/Kbd/Kbd.styles";

type KbdProps = {
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** A key, as a shortcut names it (⌘K, Esc, ↵): a small keycap in the mono face. */
export function Kbd({ children, xstyle }: KbdProps) {
  return (
    <Box as="kbd" height={20} paddingInline="xxs" radius="sm" fill="surface" border="line" xstyle={[styles.key, xstyle]}>
      {children}
    </Box>
  );
}
