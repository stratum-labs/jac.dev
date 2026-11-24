import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";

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

const styles = stylex.create({
  check: { flexShrink: 0, marginTop: 3, color: color.inkSubtle },
});
