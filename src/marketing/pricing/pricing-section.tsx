import * as stylex from "@stylexjs/stylex";

import { pricing } from "@/billing/pricing";
import { pricingCopy } from "@/marketing/pricing/pricing-copy";
import { ProductCard } from "@/marketing/pricing/product-card";
import { SdkCard } from "@/marketing/pricing/sdk-card";
import { anchors } from "@/site/anchors";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { Stack } from "@/ui/primitives/stack/stack";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The free SDK and each pay-as-you-go hosted tool. */
export function PricingSection() {
  return (
    <Section id={anchors.pricing} aria-labelledby="pricing-title">
      <Stack gap="xxl">
        <SectionHeading title={<span id="pricing-title">{pricingCopy.title}</span>} lead={pricingCopy.lead} />
        <div {...stylex.props(styles.cards)}>
          <Reveal>
            <SdkCard />
          </Reveal>
          {pricing.products.map((product, index) => (
            <Reveal key={product.id} delay={0.05 * (index + 1)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Stack>
    </Section>
  );
}

const styles = stylex.create({
  cards: {
    display: "grid",
    gap: space.sm,
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.sm]: "repeat(2, minmax(0, 1fr))",
      [media.lg]: "repeat(4, minmax(0, 1fr))",
    },
  },
});
