import { DocsShell } from "@/docs/DocsShell/DocsShell";
import { DocsSidebar } from "@/docs/DocsSidebar/DocsSidebar";

/** What a docs page shows while its URL resolves: the page list, beside an empty article. */
export function DocsPageFallback() {
  return <DocsShell sidebar={<DocsSidebar />}>{null}</DocsShell>;
}
