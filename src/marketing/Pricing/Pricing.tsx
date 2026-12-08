import { pricing } from "@/billing/pricing";
import { styles } from "@/marketing/Pricing/Pricing.styles";
import { ProductCard } from "@/marketing/Pricing/ProductCard";
import { SdkCard } from "@/marketing/Pricing/SdkCard";
import { pricingCopy } from "@/marketing/Pricing/pricingCopy";
import { anchors } from "@/marketing/anchors";
import { Reveal } from "@/ui/motion/Reveal";
import { Box } from "@/ui/primitives/Box/Box";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The free SDK and each pay-as-you-go hosted tool. */
export function Pricing() {
  return (
    <Section id={anchors.pricing} aria-labelledby="pricing-title">
      <Stack gap="xxl">
        <SectionHeading title={<span id="pricing-title">{pricingCopy.title}</span>} lead={pricingCopy.lead} />
        <Box xstyle={styles.cards}>
          <Reveal>
            <SdkCard />
          </Reveal>
          {pricing.products.map((product, index) => (
            <Reveal key={product.id} delay={0.05 * (index + 1)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </Box>
      </Stack>
    </Section>
  );
}
