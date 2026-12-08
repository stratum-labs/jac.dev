import type { Token } from "marked";

import { styles } from "@/docs/md/primitives/MarkdownBody/blocks/List.styles";
import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A list in a docs page: numbered when `ordered`, as steps are, bulleted otherwise. */
export function List({ ordered, items }: { ordered: boolean; items: ReadonlyArray<ReadonlyArray<Token>> }) {
  return (
    <Stack as={ordered ? "ol" : "ul"} gap="xs" xstyle={[styles.list, ordered ? styles.numbered : styles.bulleted]}>
      {items.map((item, index) => (
        <Text as="li" key={index} size="md" leading="relaxed" tone="muted">
          <MarkdownInline tokens={item} />
        </Text>
      ))}
    </Stack>
  );
}
