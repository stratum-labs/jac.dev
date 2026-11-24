import { anchors } from "@/site/anchors";
import { routes } from "@/site/routes";

export type FooterColumn = {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
};

export const footerLinkColumns: ReadonlyArray<FooterColumn> = [
  {
    title: "Product",
    links: [
      { label: "Quick start", href: `/#${anchors.quickstart}` },
      { label: "Features", href: `/#${anchors.features}` },
      { label: "Pricing", href: `/#${anchors.pricing}` },
      { label: "Changelog", href: routes.changelog },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: routes.docs },
      { label: "API reference", href: routes.apiReference },
      { label: "Dashboard", href: routes.dashboard },
      { label: "Status", href: routes.status },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: routes.contact },
      { label: "Terms", href: routes.terms },
      { label: "Privacy", href: routes.privacy },
    ],
  },
];
