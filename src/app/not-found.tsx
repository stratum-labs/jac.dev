import { NotFoundSection } from "@/site/not-found/not-found-section";
import { SiteFooter } from "@/site/footer/site-footer";
import { SiteHeader } from "@/site/header/site-header";

/**
 * Any address the site doesn't have. It renders under the root layout, outside
 * the marketing group, so it brings the site's header and footer itself.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <NotFoundSection />
      </main>
      <SiteFooter />
    </>
  );
}
