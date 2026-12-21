import type { ReactNode } from "react";

import { styles } from "@/ui/CommandPalette/CommandFooter/CommandFooter.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

type CommandFooterProps = {
  /** Whose search it is, at the far left: a mark. */
  brand: ReactNode;
  /** Its <CommandHint>s, the keys that drive it, at the far right. */
  children: ReactNode;
};

/** A <CommandPalette>'s bottom bar: its brand at one end, the keys that drive it at the other, once there's room and likely a keyboard. */
export function CommandFooter({ brand, children }: CommandFooterProps) {
  return (
    <Stack direction="row" align="center" justify="between" gap="md" paddingInline="md" height={44} ruled="top">
      {brand}
      <Stack direction="row" align="center" gap="md" xstyle={styles.hints}>
        {children}
      </Stack>
    </Stack>
  );
}
