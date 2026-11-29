import { OverviewExplore } from "@/docs/DocsOverview/OverviewExplore/OverviewExplore";
import { OverviewHero } from "@/docs/DocsOverview/OverviewHero/OverviewHero";
import { OverviewTools } from "@/docs/DocsOverview/OverviewTools/OverviewTools";
import { DocsShell } from "@/docs/DocsShell/DocsShell";
import { DocsSidebar } from "@/docs/DocsSidebar/DocsSidebar";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The docs' home: a hero that tabs through an agent, its events and its tools in code, the hosted tools, and every page by group. Wide, with no headings column. */
export function DocsOverview() {
  return (
    <DocsShell sidebar={<DocsSidebar active="overview" />}>
      <Stack gap="xl">
        <OverviewHero />
        <OverviewTools />
        <OverviewExplore />
      </Stack>
    </DocsShell>
  );
}
