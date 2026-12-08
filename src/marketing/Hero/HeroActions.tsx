import { ArrowRight } from "lucide-react";

import { heroCopy } from "@/marketing/Hero/heroCopy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The hero's actions: get a key, or read the docs. They take the pointer from the figure behind. */
export function HeroActions() {
  return (
    <Stack direction="row" gap="xs" wrap pointer="auto">
      <Button href={routes.signup} trailing={<ArrowRight size={16} aria-hidden />}>
        {heroCopy.actions.primary}
      </Button>
      <Button href={routes.docs} variant="secondary">
        {heroCopy.actions.secondary}
      </Button>
    </Stack>
  );
}
