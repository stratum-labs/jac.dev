import { SiteFooter } from "@/site/footer/site-footer";
import { SiteHeader } from "@/site/header/site-header";

/**
 * Chrome for the single-page marketing site. Docs, API reference, and the
 * dashboard get their own route groups and layouts.
 */
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
