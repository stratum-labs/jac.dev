import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/QuickstartCodeColumn.styles";
import { QuickstartCardDeck } from "@/marketing/Quickstart/QuickstartCodeColumn/QuickstartCardDeck";
import { Box } from "@/ui/primitives/Box/Box";

/** The quickstart's right column: the code deck, rising `peek` px above the panel on wide screens and cut off at its foot. */
export function QuickstartCodeColumn({ peek }: { peek: number }) {
  return (
    <Box position="relative" xstyle={styles.column}>
      <QuickstartCardDeck xstyle={styles.deck(peek)} />
    </Box>
  );
}
