import { markdownTable } from "@/docs/md/snippets/tables/markdownTable";
import { modelProviders } from "@/marketing/providers/modelProviders";

/** The model families the home page's models section shows, and the provider or endpoint each runs through, as a Markdown table (`{{providers}}`). */
export function providersTable(): string {
  return markdownTable(["Models", "Through"], modelProviders.map((provider) => [provider.name, provider.via]));
}
