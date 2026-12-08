import type { ReactNode } from "react";

import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The top of a plan card: its name, and a badge at the end if it has one. */
export function PlanHead({ name, badge }: { name: string; badge?: ReactNode }) {
  return (
    <Stack direction="row" align="center" justify="between" gap="xs" minHeight={28}>
      <Text size="lg" weight="medium">
        {name}
      </Text>
      {badge}
    </Stack>
  );
}
