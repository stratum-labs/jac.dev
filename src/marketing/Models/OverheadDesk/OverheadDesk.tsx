"use client";

import { type ReactNode, useRef } from "react";

import { styles } from "@/marketing/Models/OverheadDesk/OverheadDesk.styles";
import { useOverheadLayout } from "@/marketing/Models/OverheadDesk/useOverheadLayout";
import { ProviderStage } from "@/marketing/Models/ProviderStage/ProviderStage";
import { Box } from "@/ui/primitives/Box/Box";

/**
 * The providers' stickers seen from above across the whole of the section,
 * the copy laid over the desk's lower left on wide screens and above it on a
 * phone. The desk is laid out once the page is measured, keeping its
 * stickers clear of the copy, and they slide aside as the copy moves.
 */
export function OverheadDesk({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const layout = useOverheadLayout(frame, copy);
  return (
    <Box xstyle={styles.desk}>
      <Box ref={frame} xstyle={styles.frame}>
        {layout && <ProviderStage layout={layout} />}
      </Box>
      <Box ref={copy} xstyle={styles.copy}>
        {children}
      </Box>
    </Box>
  );
}
