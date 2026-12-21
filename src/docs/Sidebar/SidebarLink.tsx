"use client";

import { usePathname } from "next/navigation";

import type { DocsIndexEntry } from "@/docs/catalog/docsCatalog";
import { styles } from "@/docs/Sidebar/SidebarLink.styles";
import { Box } from "@/ui/primitives/Box/Box";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** A page in the docs' sidebar: quiet, or lit on a raised fill while it's the page open, read from the address, so the list lights it wherever it's drawn. */
export function SidebarLink({ page }: { page: DocsIndexEntry }) {
  const active = usePathname() === page.href;
  return (
    <Box as="li" radius="md" fill={active ? "raised" : undefined}>
      <TextLink
        href={page.href}
        prefetch
        aria-current={active ? "page" : undefined}
        tone={active ? "ink" : "quiet"}
        weight={active ? "medium" : undefined}
        size="sm"
        xstyle={styles.link}
      >
        {page.title}
      </TextLink>
    </Box>
  );
}
