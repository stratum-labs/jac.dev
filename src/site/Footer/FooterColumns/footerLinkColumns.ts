import { anchors } from "@/marketing/anchors";
import { routes } from "@/site/routes";

/** One titled column of footer links. */
export type FooterColumn = {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
};

/** The footer's link columns, left to right. */
export const footerLinkColumns: ReadonlyArray<FooterColumn> = [
  {
    title: "Product",
    links: [
      { label: "Quick start", href: `/#${anchors.quickstart}` },
      { label: "Features", href: `/#${anchors.features}` },
      { label: "Pricing", href: `/#${anchors.pricing}` },
      { label: "Release notes", href: routes.releaseNotes },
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
