import { LeadSwap } from "@/marketing/Models/LeadSwap/LeadSwap";
import { NamedModelProvider } from "@/marketing/Models/NamedModelProvider";
import { OverheadDesk } from "@/marketing/Models/OverheadDesk/OverheadDesk";
import { modelsCopy } from "@/marketing/Models/modelsCopy";
import { anchors } from "@/marketing/anchors";
import { Reveal } from "@/ui/motion/Reveal";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";

/**
 * The models section seen from above: the providers' stickers spread across
 * the whole section, as a desk seen from overhead, and the copy laid over it,
 * its closing words giving way to the chosen sticker's client line.
 */
export function Models() {
  return (
    <NamedModelProvider>
      <Section id={anchors.models} aria-labelledby="models-title">
        <OverheadDesk>
          <Reveal>
            <SectionHeading title={<span id="models-title">{modelsCopy.title}</span>} lead={<LeadSwap swap={modelsCopy.leadSwap} />} />
          </Reveal>
        </OverheadDesk>
      </Section>
    </NamedModelProvider>
  );
}
