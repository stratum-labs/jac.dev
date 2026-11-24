import type { ReactNode } from "react";

import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** "2  Define an agent" in a code card's header. */
export function StepTitle({ step, children }: { step: number; children: ReactNode }) {
  return (
    <Stack as="span" inline direction="row" align="center" gap="xs">
      <Tile size={20} radius="sm" fill="neutral">
        <Text as="span" size="xs" mono>
          {step}
        </Text>
      </Tile>
      <Text as="span" size="sm" weight="medium" tone="ink" truncate>
        {children}
      </Text>
    </Stack>
  );
}
