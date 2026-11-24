import * as stylex from "@stylexjs/stylex";

import { QuickstartCodeColumn } from "@/marketing/quickstart/quickstart-code-column";
import { QuickstartIntro } from "@/marketing/quickstart/quickstart-intro";
import { anchors } from "@/site/anchors";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

const TITLE_ID = "quickstart-title";

/** How far the code deck rises above the panel on wide screens; the section keeps that much room above it. */
const PEEK_ABOVE = 72;

/**
 * A warm panel with the copy and key on the left. The code deck on the right
 * rises out of the panel's top edge and is cut off by its bottom edge.
 */
export function Quickstart() {
  return (
    <Section id={anchors.quickstart} aria-labelledby={TITLE_ID} innerStyle={styles.section}>
      <Reveal>
        <div {...stylex.props(styles.panel)}>
          <QuickstartIntro titleId={TITLE_ID} />
          <QuickstartCodeColumn peek={PEEK_ABOVE} />
        </div>
      </Reveal>
    </Section>
  );
}

const styles = stylex.create({
  section: { paddingTop: { default: space.section, [media.md]: `calc(${space.section} + ${PEEK_ABOVE}px)` } },
  panel: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 5fr) minmax(0, 6fr)" },
    minHeight: { default: null, [media.md]: 480 },
    borderRadius: radius.xl,
    backgroundColor: color.surface,
    clipPath: "inset(-400px -400px 0 -400px round 0 0 20px 20px)",
  },
});
