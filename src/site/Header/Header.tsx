import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Nav } from "@/site/Header/Nav";
import { styles } from "@/site/Header/Header.styles";
import { Logo } from "@/site/Logo/Logo";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * Sticky top bar: logo left; pages and account actions right.
 * @param search The surface's search, first among the actions, when it has one: the docs pass theirs.
 */
export function Header({ search }: { search?: ReactNode }) {
  return (
    <header {...stylex.props(styles.bar)}>
      <Stack direction="row" align="center" justify="between" height={60} xstyle={styles.column}>
        <Logo />
        <Nav search={search} />
      </Stack>
    </header>
  );
}
