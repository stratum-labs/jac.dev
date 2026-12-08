import type { Token } from "marked";

import { styles } from "@/docs/md/primitives/MarkdownBody/blocks/Table.styles";
import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";

/** A table in a docs page, its rows ruled apart; it scrolls sideways rather than squeezing on a narrow screen. */
export function Table({ header, rows }: { header: ReadonlyArray<ReadonlyArray<Token>>; rows: ReadonlyArray<ReadonlyArray<ReadonlyArray<Token>>> }) {
  return (
    <Box overflow="hidden" radius="lg" border="line" xstyle={styles.frame}>
      <Box as="table" xstyle={styles.table}>
        <Box as="thead" fill="surface">
          <Box as="tr">
            {header.map((cell, index) => (
              <Text as="th" key={index} size="sm" weight="medium" xstyle={styles.cell}>
                <MarkdownInline tokens={cell} />
              </Text>
            ))}
          </Box>
        </Box>
        <Box as="tbody">
          {rows.map((row, index) => (
            <Box as="tr" key={index}>
              {row.map((cell, column) => (
                <Text as="td" key={column} size="sm" tone="muted" ruled="top" xstyle={styles.cell}>
                  <MarkdownInline tokens={cell} />
                </Text>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
