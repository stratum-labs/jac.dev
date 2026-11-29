import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { NavLink } from "@/site/Header/NavLink";
import { styles } from "@/site/Header/Nav.styles";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The header's links: a search if the page has one, the docs where there's room, then a rule, then log in and sign up. */
export function Nav({ search }: { search?: ReactNode }) {
  return (
    <Stack as="nav" aria-label="Main" direction="row" align="center" gap="xxs">
      {search}
      <NavLink href={routes.docs} xstyle={styles.wide}>
        Docs
      </NavLink>
      <NavLink href={routes.apiReference} xstyle={styles.wide}>
        API
      </NavLink>
      <span aria-hidden {...stylex.props(styles.rule)} />
      <NavLink href={routes.login}>Log in</NavLink>
      <Button href={routes.signup} size="sm">
        Sign up
      </Button>
    </Stack>
  );
}
