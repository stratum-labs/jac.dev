import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { styles } from "@/marketing/Pricing/PlanCard/PlanInclude.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One thing a plan includes, checked. */
export function PlanInclude({ children }: { children: string }) {
  return (
    <Stack as="li" direction="row" align="start" gap="xs">
      <Check size={14} aria-hidden {...stylex.props(styles.check)} />
      <Text as="span" size="sm" tone="muted">
        {children}
      </Text>
    </Stack>
  );
}
