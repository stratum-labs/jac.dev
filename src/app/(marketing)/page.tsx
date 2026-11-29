import { Cta } from "@/marketing/Cta/Cta";
import { Faq } from "@/marketing/Faq/Faq";
import { Features } from "@/marketing/Features/Features";
import { Hero } from "@/marketing/Hero/Hero";
import { Models } from "@/marketing/Models/Models";
import { Pricing } from "@/marketing/Pricing/Pricing";
import { Quickstart } from "@/marketing/Quickstart/Quickstart";

/** The home page, its sections top to bottom. */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <Quickstart />
      <Models />
      <Features />
      <Pricing />
      <Cta />
      <Faq />
    </main>
  );
}
