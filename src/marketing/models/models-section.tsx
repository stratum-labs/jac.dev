import * as stylex from "@stylexjs/stylex";

import { LeadSwap } from "@/marketing/models/lead-swap";
import { modelsCopy } from "@/marketing/models/models-copy";
import { NamedModelProvider } from "@/marketing/models/named-model-provider";
import { ProviderStage } from "@/marketing/models/scenes/provider-stage";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The models section: the copy on the left, its closing words giving way to
 * the one client line that changes for whichever sticker is chosen; on the
 * right, the providers' stickers on a desk.
 */
export function ModelsSection() {
  return (
    <NamedModelProvider>
      <Section aria-labelledby="models-title" innerStyle={styles.grid}>
        <Reveal>
          <SectionHeading
            title={<span id="models-title">{modelsCopy.title}</span>}
            lead={<LeadSwap swap={modelsCopy.leadSwap} />}
          />
        </Reveal>
        <ProviderStage />
      </Section>
    </NamedModelProvider>
  );
}

const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "center",
    gap: { default: space.xxl, [media.md]: space.xxxl },
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "minmax(0, 5fr) minmax(0, 6fr)",
    },
  },
});
