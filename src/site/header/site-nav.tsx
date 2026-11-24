import * as stylex from "@stylexjs/stylex";

import { NavLink } from "@/site/header/nav-link";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/button/button";
import { Stack } from "@/ui/primitives/stack/stack";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The header's links: the docs where there's room, then a rule, then log in and sign up. */
export function SiteNav() {
  return (
    <Stack as="nav" aria-label="Main" direction="row" align="center" gap="xxs">
      <NavLink href={routes.docs} xstyle={styles.wide}>
        Docs
      </NavLink>
      <NavLink href={routes.apiReference} xstyle={styles.wide}>
        API
      </NavLink>
      <span aria-hidden {...stylex.props(styles.divider)} />
      <NavLink href={routes.login}>Log in</NavLink>
      <Button href={routes.signup} size="sm">
        Sign up
      </Button>
    </Stack>
  );
}

const styles = stylex.create({
  wide: { display: { default: "none", [media.sm]: "inline-flex" } },
  divider: {
    display: { default: "none", [media.sm]: "block" },
    width: 1,
    height: 16,
    marginInline: space.xs,
    backgroundColor: color.line,
  },
});
