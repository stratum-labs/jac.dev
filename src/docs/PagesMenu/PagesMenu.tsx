import type { ReactNode } from "react";

import { docsCopy } from "@/docs/docsCopy";
import { Sidebar } from "@/docs/Sidebar/Sidebar";
import { NavMenu } from "@/ui/NavMenu/NavMenu";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * The page list on a phone, where the sidebar has no column: a menu in the
 * header that opens every page, by group, below it.
 * @param account What the header gives up to the menu on a phone, over the pages: logging in and signing up. The docs can't draw the site's own components, so the layout hands it in.
 */
export function PagesMenu({ account }: { account: ReactNode }) {
  return (
    <NavMenu label={docsCopy.pagesLabel} closeLabel={docsCopy.closePages}>
      <Stack gap="lg">
        <Box ruled="bottom" paddingBottom="lg">
          {account}
        </Box>
        <Sidebar />
      </Stack>
    </NavMenu>
  );
}
