import * as stylex from "@stylexjs/stylex";
import { ArrowRight } from "lucide-react";

import { heroCopy } from "@/marketing/hero/hero-copy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/button/button";
import { Stack } from "@/ui/primitives/stack/stack";

/** The hero's actions: get a key, or read the docs. */
export function HeroActions() {
  return (
    <Stack direction="row" gap="xs" wrap xstyle={styles.reachable}>
      <Button href={routes.signup} trailing={<ArrowRight size={16} aria-hidden />}>
        {heroCopy.actions.primary}
      </Button>
      <Button href={routes.docs} variant="secondary">
        {heroCopy.actions.secondary}
      </Button>
    </Stack>
  );
}

const styles = stylex.create({
  // Takes the pointer itself: the copy column around it lets it through to the figure.
  reachable: { pointerEvents: "auto" },
});
