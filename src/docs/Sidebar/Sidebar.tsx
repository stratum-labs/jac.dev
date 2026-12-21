import { docsCopy } from "@/docs/docsCopy";
import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { SidebarGroup } from "@/docs/Sidebar/SidebarGroup";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Every docs page, under its group, the open one lit. */
export function Sidebar() {
  return (
    <Stack as="nav" aria-label={docsCopy.navLabel} gap="lg">
      {docsCatalog.groups().map(({ group, pages }) => (
        <SidebarGroup key={group} group={group} pages={pages} />
      ))}
    </Stack>
  );
}
