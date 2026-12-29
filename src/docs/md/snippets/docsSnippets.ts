import { pricing } from "@/billing/pricing";
import { toolCallFlows } from "@/docs/catalog/toolCallFlows";
import { codeFence } from "@/docs/md/snippets/fences/codeFence";
import { extraFence } from "@/docs/md/snippets/fences/extraFence";
import { faqSnippet } from "@/docs/Reference/Faq/faqSnippet";
import { firstRequest } from "@/docs/GetStarted/Quickstart/firstRequest";
import { flowFence } from "@/docs/md/snippets/fences/flowFence";
import { hostedToolsTable } from "@/docs/GetStarted/Overview/hostedToolsTable";
import { pricingTable } from "@/docs/GetStarted/Pricing/pricingTable";
import { providersTable } from "@/docs/GetStarted/Providers/providersTable";
import { quickstartFile } from "@/docs/Tools/Tools/quickstartFile";
import { releaseNotesSnippet } from "@/docs/GetStarted/ReleaseNotes/releaseNotesSnippet";
import { sdkFences } from "@/docs/md/snippets/fences/sdkFences";
import { startRun } from "@/docs/Agents/Runs/startRun";
import { toolPriceTable } from "@/docs/md/snippets/tables/toolPriceTable";
import { installCommands } from "@/marketing/Quickstart/QuickstartCodeColumn/InstallCard/installCommands";
import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { sdkLanguages } from "@/site/sdkLanguages";

/**
 * What the docs share with the rest of the site, by the name a page writes
 * on a line of its own (`{{install}}`), as Markdown, so a page never drifts
 * from the home page, billing or the FAQ: the install commands, and Python's
 * with the extras hosted tools need; the first request (also the overview's),
 * each quick start step after install, the run step with its imports, and the
 * steps as one file; the hosted tools, what bills, and one tool's price; the
 * providers; the FAQ; and how a call to each kind of tool runs; and the
 * release notes, read from their files each time a page asks.
 */
export const docsSnippets: Readonly<Record<string, string>> = {
  install: sdkLanguages.map(({ id, label }) => codeFence(`bash ${label} for=${id}`, installCommands[id])).join("\n"),
  "install:hosted-tools": extraFence("search", "youtube"),
  "install:search": extraFence("search"),
  "install:youtube": extraFence("youtube"),
  "first-request": sdkFences(firstRequest),
  "start-run": sdkFences(startRun),
  "quickstart:file": sdkFences(quickstartFile),
  ...Object.fromEntries(quickstartSteps.map((step) => [`quickstart:${step.id}`, sdkFences(step.code)])),
  "hosted-tools": hostedToolsTable(),
  pricing: pricingTable(),
  ...Object.fromEntries(pricing.products.map((product) => [`price:${product.id}`, toolPriceTable(product)])),
  providers: providersTable(),
  faq: faqSnippet(),
  get "release-notes"() {
    return releaseNotesSnippet();
  },
  ...Object.fromEntries(Object.entries(toolCallFlows).map(([name, flow]) => [`flow:${name}`, flowFence(name, flow)])),
};
