import { pricing } from "@/billing/pricing";
import { PlanCard } from "@/marketing/Pricing/PlanCard/PlanCard";
import { routes } from "@/site/routes";

/** The SDK itself: always free. */
export function SdkCard() {
  return (
    <PlanCard
      name={pricing.selfHosted.name}
      price={pricing.selfHosted.price}
      unit="forever"
      billing="No key or card needed"
      action={{ label: "Read the quick start", href: routes.quickstartDocs }}
      includes={pricing.selfHosted.includes}
    />
  );
}
