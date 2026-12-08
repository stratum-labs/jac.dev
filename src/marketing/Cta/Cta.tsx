import { ArrowUpRight, KeyRound, Terminal } from "lucide-react";

import { styles } from "@/marketing/Cta/Cta.styles";
import { ctaCopy } from "@/marketing/Cta/ctaCopy";
import { CtaRow } from "@/marketing/Cta/CtaRow";
import { product } from "@/site/product";
import { routes } from "@/site/routes";
import { CopyButton } from "@/ui/code/CopyButton";
import { Reveal } from "@/ui/motion/Reveal";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** Closing call to action: the pitch on the left, the two ways in on the right. */
export function Cta() {
  return (
    <Section innerStyle={styles.grid}>
      <Reveal>
        <SectionHeading title={ctaCopy.title} lead={ctaCopy.lead} />
      </Reveal>
      <Reveal delay={0.1}>
        <Stack gap="sm">
          <CtaRow
            icon={<KeyRound size={18} aria-hidden />}
            title={ctaCopy.key.title}
            detail={ctaCopy.key.detail}
            href={routes.signup}
            trailing={<ArrowUpRight size={16} aria-hidden />}
          />
          <CtaRow
            icon={<Terminal size={18} aria-hidden />}
            title={
              <Text as="span" mono>
                {product.install}
              </Text>
            }
            detail={ctaCopy.install.detail}
            trailing={<CopyButton text={product.install} label={ctaCopy.install.copyLabel} />}
          />
        </Stack>
      </Reveal>
    </Section>
  );
}
