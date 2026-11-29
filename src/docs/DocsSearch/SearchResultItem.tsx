import { FileText, Hash } from "lucide-react";

import { Highlighted } from "@/docs/DocsSearch/Highlighted";
import type { SearchHit } from "@/docs/DocsSearch/SearchHit";
import { styles } from "@/docs/DocsSearch/SearchResultItem.styles";
import { sectionBreadcrumb } from "@/docs/DocsSearch/sectionBreadcrumb";
import { searchSnippet } from "@/docs/DocsSearch/searchSnippet";
import { CommandItem } from "@/ui/CommandPalette/CommandItem";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type SearchResultItemProps = {
  hit: SearchHit;
  /** Its place in the list. */
  index: number;
  onChoose: () => void;
};

/**
 * One result on one line: a page's or a heading's mark in a tile, its title,
 * and where it sits, at the right. On a phone, with no preview beside the
 * list, the stretch of it that matched shows under the title.
 */
export function SearchResultItem({ hit, index, onChoose }: SearchResultItemProps) {
  const { section, terms } = hit;
  const Icon = section.heading === undefined ? FileText : Hash;
  return (
    <CommandItem value={hit} index={index} href={section.href} onChoose={onChoose}>
      <Stack direction="row" align="center" gap="sm">
        <Box width={26} height={26} radius="sm" fill="raised" xstyle={styles.tile}>
          <Icon size={14} aria-hidden />
        </Box>
        <Stack gap="none" grow>
          <Text size="sm" weight="medium" truncate>
            <Highlighted text={section.heading ?? section.page} terms={terms} />
          </Text>
          <Text size="xs" tone="muted" clamp={2} xstyle={styles.snippet}>
            <Highlighted text={searchSnippet(section, terms)} terms={terms} />
          </Text>
        </Stack>
        <Text size="xs" tone="subtle" truncate xstyle={styles.place}>
          {sectionBreadcrumb(section)}
        </Text>
      </Stack>
    </CommandItem>
  );
}
