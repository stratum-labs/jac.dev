import { styles } from "@/marketing/Quickstart/Quickstart.styles";
import { QuickstartCodeColumn } from "@/marketing/Quickstart/QuickstartCodeColumn/QuickstartCodeColumn";
import { QuickstartIntro } from "@/marketing/Quickstart/QuickstartIntro/QuickstartIntro";
import { anchors } from "@/marketing/anchors";
import { Reveal } from "@/ui/motion/Reveal";
import { Box } from "@/ui/primitives/Box/Box";
import { Section } from "@/ui/primitives/Section/Section";

const TITLE_ID = "quickstart-title";

/** How far the code deck rises above the panel on wide screens; the section keeps that much room above it. */
const PEEK_ABOVE = 72;

/**
 * A warm panel with the copy and key on the left. The code deck on the right
 * rises out of the panel's top edge and is cut off by its bottom edge.
 */
export function Quickstart() {
  return (
    <Section id={anchors.quickstart} aria-labelledby={TITLE_ID} innerStyle={styles.section(PEEK_ABOVE)}>
      <Reveal>
        <Box position="relative" radius="xl" fill="surface" xstyle={styles.panel}>
          <QuickstartIntro titleId={TITLE_ID} />
          <QuickstartCodeColumn peek={PEEK_ABOVE} />
        </Box>
      </Reveal>
    </Section>
  );
}
