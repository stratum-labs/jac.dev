import { DocsOverview } from "@/docs/DocsOverview/DocsOverview";
import { docsMetadata } from "@/docs/docsMetadata";

export const metadata = docsMetadata("overview");

export default function DocsHomePage() {
  return <DocsOverview />;
}
