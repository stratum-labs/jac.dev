import type { ReactNode } from "react";

import { styles } from "@/docs/GetStarted/Overview/Hero/RisingCodePanel/RisingCodePanel.styles";
import { Box } from "@/ui/primitives/Box/Box";

/**
 * A warm panel with words on the left and code on the right, the code rising
 * above the panel and running off its foot, cut there with the panel's
 * corners, as the site's quick start does. On a phone the code sits inside
 * the panel, under the words.
 */
export function RisingCodePanel({ copy, code }: { copy: ReactNode; code: ReactNode }) {
  return (
    <Box fill="surface" radius="xl" xstyle={styles.panel}>
      <Box xstyle={styles.copy}>{copy}</Box>
      <Box xstyle={styles.codeColumn}>
        <Box xstyle={styles.code}>{code}</Box>
      </Box>
    </Box>
  );
}
