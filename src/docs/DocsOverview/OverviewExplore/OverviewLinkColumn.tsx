import { ArrowUpRight } from "lucide-react";

import { styles } from "@/docs/DocsOverview/OverviewExplore/OverviewLinkColumn.styles";
import { Box } from "@/ui/primitives/Box/Box";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** A column of links under its title, each on its own ruled row with an arrow at its end. */
export function OverviewLinkColumn({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <Stack gap="sm">
      <Heading level={3} size="sm">
        {title}
      </Heading>
      <Stack as="ul" gap="none">
        {links.map((link) => (
          <Box as="li" key={link.href} ruled="top">
            <TextLink href={link.href} size="sm" xstyle={styles.link}>
              {link.label}
              <ArrowUpRight size={14} aria-hidden />
            </TextLink>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}
