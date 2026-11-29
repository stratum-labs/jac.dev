import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The ways to start with a hosted tool, at its card's foot: the first, then the second. */
export function ToolActions() {
  const { primary, secondary } = overviewCopy.tools;
  return (
    <Stack direction="row" gap="xs" wrap>
      <Button href={primary.href} size="sm" prefetch>
        {primary.label}
      </Button>
      <Button href={secondary.href} size="sm" variant="secondary">
        {secondary.label}
      </Button>
    </Stack>
  );
}
