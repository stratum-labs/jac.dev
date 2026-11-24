import { Cta } from "@/marketing/cta/cta";
import { Faq } from "@/marketing/faq/faq";
import { Features } from "@/marketing/features/features";
import { Hero } from "@/marketing/hero/hero";
import { ModelsSection } from "@/marketing/models/models-section";
import { PricingSection } from "@/marketing/pricing/pricing-section";
import { Quickstart } from "@/marketing/quickstart/quickstart";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Quickstart />
      <ModelsSection />
      <Features />
      <PricingSection />
      <Cta />
      <Faq />
    </main>
  );
}
