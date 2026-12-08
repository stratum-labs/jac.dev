import type { ReactNode } from "react";

import { Text } from "@/ui/primitives/Text/Text";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** A round icon button in the chat's message box: quiet (attach), or filled `inverse` (send). A picture of one. */
export function ComposerButton({ tone, children }: { tone?: "inverse"; children: ReactNode }) {
  return (
    <Tile size={28} radius="pill" fill={tone}>
      {tone ? children : <Text as="span" tone="muted">{children}</Text>}
    </Tile>
  );
}
