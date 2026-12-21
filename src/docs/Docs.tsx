import type { ReactNode } from "react";

import { docsCopy } from "@/docs/docsCopy";
import { styles } from "@/docs/Docs.styles";
import { Sidebar } from "@/docs/Sidebar/Sidebar";
import { OnThisPage } from "@/docs/OnThisPage/OnThisPage";
import type { TocEntry } from "@/docs/md/parseDocsMarkdown";
import { Box } from "@/ui/primitives/Box/Box";

type DocsProps = {
  /** The page's headings, listed on the right on wide screens; without them, the article takes their column too. */
  toc?: ReadonlyArray<TocEntry>;
  children: ReactNode;
};

/** The docs' three columns: the page list, the article, and the page's headings, the side columns staying in view as the article scrolls. */
export function Docs({ toc, children }: DocsProps) {
  return (
    <Box xstyle={styles.shell}>
      <Box as="aside" aria-label={docsCopy.pagesLabel} xstyle={[styles.side, styles.sidebar]}>
        <Sidebar />
      </Box>
      <Box as="main" xstyle={[styles.main, toc === undefined && styles.wide]}>
        {children}
      </Box>
      {toc !== undefined && (
        <Box as="aside" aria-label={docsCopy.onThisPage} xstyle={[styles.side, styles.toc]}>
          <OnThisPage entries={toc} />
        </Box>
      )}
    </Box>
  );
}
