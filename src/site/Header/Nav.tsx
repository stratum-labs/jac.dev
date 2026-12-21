import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { navCopy } from "@/site/Header/navCopy";
import { NavLink } from "@/site/Header/NavLink";
import { styles } from "@/site/Header/Nav.styles";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The header's links: a search if the page has one, the docs where there's room, then a rule, then log in and sign up, then the page's own menu if it has one, which takes log in and sign up into it on a phone. */
export function Nav({ search, menu }: { search?: ReactNode; menu?: ReactNode }) {
  return (
    <Stack as="nav" aria-label={navCopy.label} direction="row" align="center" gap="xxs">
      {search}
      <NavLink href={routes.docs} xstyle={styles.wide}>
        {navCopy.docs}
      </NavLink>
      <NavLink href={routes.apiReference} xstyle={styles.wide}>
        {navCopy.api}
      </NavLink>
      <span aria-hidden {...stylex.props(styles.rule)} />
      <NavLink href={routes.login} xstyle={menu !== undefined && styles.wide}>
        {navCopy.login}
      </NavLink>
      <Button href={routes.signup} size="sm" xstyle={menu !== undefined && styles.wide}>
        {navCopy.signup}
      </Button>
      {menu}
    </Stack>
  );
}
