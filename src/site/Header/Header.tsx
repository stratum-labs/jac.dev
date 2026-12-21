import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Nav } from "@/site/Header/Nav";
import { styles } from "@/site/Header/Header.styles";
import { Logo } from "@/site/Logo/Logo";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * Sticky top bar: logo left; pages and account actions right.
 * @param search The surface's search, first among the actions, when it has one: the docs pass theirs.
 * @param menu The surface's own links on a phone, last among the actions, when it has them: the docs pass their page list.
 */
export function Header({ search, menu }: { search?: ReactNode; menu?: ReactNode }) {
  return (
    <header {...stylex.props(styles.bar)}>
      <Stack direction="row" align="center" justify="between" height="full" xstyle={styles.column}>
        <Logo />
        <Nav search={search} menu={menu} />
      </Stack>
    </header>
  );
}
