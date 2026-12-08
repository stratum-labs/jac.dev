import { pricing } from "@/billing/pricing";
import { PlanCard } from "@/marketing/Pricing/PlanCard/PlanCard";
import { pricingCopy } from "@/marketing/Pricing/pricingCopy";
import { routes } from "@/site/routes";

/** The SDK itself: always free. */
export function SdkCard() {
  return (
    <PlanCard
      name={pricing.selfHosted.name}
      price={pricing.selfHosted.price}
      unit={pricingCopy.sdk.unit}
      billing={pricingCopy.sdk.billing}
      action={{ label: pricingCopy.sdk.action, href: routes.quickstartDocs }}
      includes={pricing.selfHosted.includes}
    />
  );
}
