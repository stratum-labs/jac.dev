import * as stylex from "@stylexjs/stylex";
import { ArrowUpRight, KeyRound, Terminal } from "lucide-react";

import { ctaCopy } from "@/marketing/cta/cta-copy";
import { CtaRow } from "@/marketing/cta/cta-row";
import { sdk } from "@/sdk/sdk";
import { routes } from "@/site/routes";
import { CopyButton } from "@/ui/code/copy-button";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { Stack } from "@/ui/primitives/stack/stack";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily } from "@/ui/tokens/typography.stylex";

/** Closing call to action: the pitch on the left, the two ways in on the right. */
export function Cta() {
  return (
    <Section innerStyle={styles.grid}>
      <Reveal>
        <SectionHeading
          title={ctaCopy.title}
          lead={ctaCopy.lead}
        />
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
            title={<span {...stylex.props(styles.mono)}>{sdk.install}</span>}
            detail={ctaCopy.install.detail}
            trailing={<CopyButton text={sdk.install} label={ctaCopy.install.copyLabel} />}
          />
        </Stack>
      </Reveal>
    </Section>
  );
}

const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "center",
    gap: { default: space.xxl, [media.md]: space.xxxl },
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "repeat(2, minmax(0, 1fr))" },
  },
  mono: { fontFamily: fontFamily.mono },
});
