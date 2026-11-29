import { docsIndex } from "@/docs/docsIndex";
import { OverviewLinkColumn } from "@/docs/DocsOverview/OverviewExplore/OverviewLinkColumn";
import { styles } from "@/docs/DocsOverview/OverviewExplore/OverviewExplore.styles";
import { OverviewSectionHead } from "@/docs/DocsOverview/OverviewSectionHead";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Every docs page, a column per group, then the resources beside them. */
export function OverviewExplore() {
  const pages = docsIndex();
  const groups = [...new Set(pages.map((page) => page.group))];
  const { title, resources } = overviewCopy.explore;
  return (
    <Stack as="section" aria-labelledby="explore" gap="lg">
      <OverviewSectionHead id="explore" title={title} />
      <Box xstyle={styles.columns}>
        {groups.map((group) => (
          <OverviewLinkColumn
            key={group}
            title={group}
            links={pages.filter((page) => page.group === group).map((page) => ({ label: page.title, href: page.href }))}
          />
        ))}
        <OverviewLinkColumn title={resources.title} links={resources.links} />
      </Box>
    </Stack>
  );
}
