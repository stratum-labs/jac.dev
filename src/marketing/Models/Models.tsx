import { LeadSwap } from "@/marketing/Models/LeadSwap/LeadSwap";
import { styles } from "@/marketing/Models/Models.styles";
import { NamedModelProvider } from "@/marketing/Models/NamedModelProvider";
import { ProviderStage } from "@/marketing/Models/ProviderStage/ProviderStage";
import { modelsCopy } from "@/marketing/Models/modelsCopy";
import { anchors } from "@/marketing/anchors";
import { Reveal } from "@/ui/motion/Reveal";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";

/**
 * The models section: the copy on the left, its closing words giving way to
 * the one client line that changes for whichever sticker is chosen; on the
 * right, the providers' stickers on a desk.
 */
export function Models() {
  return (
    <NamedModelProvider>
      <Section id={anchors.models} aria-labelledby="models-title" innerStyle={styles.grid}>
        <Reveal>
          <SectionHeading title={<span id="models-title">{modelsCopy.title}</span>} lead={<LeadSwap swap={modelsCopy.leadSwap} />} />
        </Reveal>
        <ProviderStage />
      </Section>
    </NamedModelProvider>
  );
}
