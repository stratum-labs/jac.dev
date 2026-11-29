import { docsCopy } from "@/docs/docsCopy";
import { docsIndex } from "@/docs/docsIndex";
import { DocsSidebarGroup } from "@/docs/DocsSidebar/DocsSidebarGroup";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Every docs page, under its group, the open one (`active`, a slug) lit. */
export function DocsSidebar({ active }: { active?: string }) {
  const pages = docsIndex();
  const groups = [...new Set(pages.map((page) => page.group))];
  return (
    <Stack as="nav" aria-label={docsCopy.navLabel} gap="lg">
      {groups.map((group) => (
        <DocsSidebarGroup key={group} group={group} pages={pages.filter((page) => page.group === group)} active={active} />
      ))}
    </Stack>
  );
}
