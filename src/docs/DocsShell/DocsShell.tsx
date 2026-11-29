import type { ReactNode } from "react";

import { docsCopy } from "@/docs/docsCopy";
import { styles } from "@/docs/DocsShell/DocsShell.styles";
import { Box } from "@/ui/primitives/Box/Box";

type DocsShellProps = {
  /** The page list, on the left once there's room. */
  sidebar: ReactNode;
  /** The page's headings, on the right on wide screens; without them, the article takes their column too. */
  toc?: ReactNode;
  children: ReactNode;
};

/** The docs' three columns: the page list, the article, and the page's headings, the side columns staying in view as the article scrolls. */
export function DocsShell({ sidebar, toc, children }: DocsShellProps) {
  return (
    <Box xstyle={styles.shell}>
      <Box as="aside" aria-label={docsCopy.pagesLabel} xstyle={[styles.side, styles.sidebar]}>
        {sidebar}
      </Box>
      <Box as="main" xstyle={[styles.main, toc === undefined && styles.wide]}>
        {children}
      </Box>
      {toc !== undefined && (
        <Box as="aside" aria-label={docsCopy.onThisPage} xstyle={[styles.side, styles.toc]}>
          {toc}
        </Box>
      )}
    </Box>
  );
}
