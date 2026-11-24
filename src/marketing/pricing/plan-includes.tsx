import { PlanInclude } from "@/marketing/pricing/plan-include";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";

type PlanIncludesProps = { title: string; items: ReadonlyArray<string> };

/** "Includes:" and a checked list of what you get. */
export function PlanIncludes({ title, items }: PlanIncludesProps) {
  return (
    <Stack gap="sm">
      <Text size="sm" weight="medium">
        {title}
      </Text>
      <Stack as="ul" gap="xs">
        {items.map((item) => (
          <PlanInclude key={item}>{item}</PlanInclude>
        ))}
      </Stack>
    </Stack>
  );
}
