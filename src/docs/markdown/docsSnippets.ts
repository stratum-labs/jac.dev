import { pricing } from "@/billing/pricing";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { toolPrice } from "@/docs/DocsOverview/toolPrice";
import type { SdkLanguage } from "@/docs/markdown/parseDocsMarkdown";
import { type ToolCallFlowData, toolCallFlows } from "@/docs/ToolCallFlow/toolCallFlows";
import { firstRequest } from "@/docs/samples/firstRequest";
import { startRun } from "@/docs/samples/startRun";
import { questions } from "@/marketing/Faq/questions";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { installCommands } from "@/marketing/Quickstart/QuickstartCodeColumn/InstallCard/installCommands";
import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";

/**
 * What the docs share with the rest of the site, by name, as Markdown, so a
 * page never drifts from it: the install commands (`{{install}}`), the first
 * request (`{{first-request}}`, also the overview's), each quick start step
 * after install (`{{quickstart:define}}`, `{{quickstart:run}}`), the run step
 * with its imports (`{{start-run}}`), and the two as one file (`{{quickstart:file}}`), the hosted tools priced from billing
 * (`{{hosted-tools}}`, `{{pricing}}`, and one tool's, `{{price:search}}`), the providers the models section shows
 * (`{{providers}}`), the site's FAQ (`{{faq}}`), and how a call to each kind of
 * tool runs (`{{flow:your-tools}}`), drawn as a diagram and written out for the Markdown.
 */
export const docsSnippets: Readonly<Record<string, string>> = {
  install: [
    fence("bash Python for=python", installCommands.python),
    fence("bash TypeScript for=typescript", installCommands.typescript),
  ].join("\n"),
  "first-request": [fence("python", firstRequest.python), fence("typescript", firstRequest.typescript)].join("\n"),
  "start-run": [fence("python", startRun.python), fence("typescript", startRun.typescript)].join("\n"),
  "quickstart:file": [fence("python", quickstartFile("python")), fence("typescript", quickstartFile("typescript"))].join("\n"),
  "hosted-tools": hostedToolsTable(),
  pricing: pricingTable(),
  providers: providersTable(),
  faq: questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n"),
  ...Object.fromEntries(Object.entries(toolCallFlows).map(([name, flow]) => [`flow:${name}`, flowFence(name, flow)])),
  ...Object.fromEntries(pricing.products.map((product) => [`price:${product.id}`, toolPriceTable(product)])),
  ...Object.fromEntries(
    quickstartSteps.map((step) => [
      `quickstart:${step.id}`,
      [fence("python", step.code.python), fence("typescript", step.code.typescript)].join("\n"),
    ]),
  ),
};

/** The quick start's steps as one file to paste and run: the first holds every import, so they join in order. */
function quickstartFile(language: SdkLanguage): string {
  // PEP 8 keeps two blank lines before a top-level function.
  const gap = language === "python" ? "\n\n\n" : "\n\n";
  return quickstartSteps.map((step) => step.code[language].trim()).join(gap);
}

/** The hosted tools as a Markdown table: each one's name, constructor, price per thousand calls, and what it returns. */
function hostedToolsTable(): string {
  const rows = pricing.products.map((product) => {
    const card = overviewCopy.tools.cards[product.id as keyof typeof overviewCopy.tools.cards];
    return `| ${card.title} | \`${product.tool}()\` | ${toolPrice(product)} | ${card.stats[0].value} |`;
  });
  return ["| Tool | Constructor | Price | Returns |", "| --- | --- | --- | --- |", ...rows].join("\n");
}

/** What bills, from billing: the SDK free, then each hosted tool's price and what a call includes. */
function pricingTable(): string {
  const { selfHosted } = pricing;
  const rows = [
    `| ${selfHosted.name} | ${selfHosted.price} | ${selfHosted.includes.join("; ")} |`,
    ...pricing.products.map((product) => `| \`${product.tool}()\` | ${toolPrice(product)} | ${product.includes.join("; ")} |`),
  ];
  return ["| What | Price | Includes |", "| --- | --- | --- |", ...rows].join("\n");
}

/** One hosted tool's price and what a call includes, from billing, for its own page (`{{price:search}}`). */
function toolPriceTable(product: (typeof pricing.products)[number]): string {
  return ["| Price | Includes |", "| --- | --- |", `| ${toolPrice(product)} | ${product.includes.join("; ")} |`].join("\n");
}

/** The model families the site's models section shows, and the provider or endpoint each runs through. */
function providersTable(): string {
  const rows = modelProviders.map((provider) => `| ${provider.name} | ${provider.via} |`);
  return ["| Models | Through |", "| --- | --- |", ...rows].join("\n");
}

/** A tool call's flow as a `flow` block: each message's lanes and title, then the lines it carries, indented. */
function flowFence(name: string, flow: ToolCallFlowData): string {
  const messages = flow.messages.map(({ from, to, title, lines }) => {
    const route = from === to ? flow.lanes[from] : `${flow.lanes[from]} → ${flow.lanes[to]}`;
    return [`${route}: ${title}`, ...lines.map((line) => `    ${line}`)].join("\n");
  });
  return fence(`flow ${name}`, messages.join("\n"));
}

/** A fenced code block: its info string (the language, then a tab label), around its code. */
function fence(info: string, code: string): string {
  return ["```" + info, code.trim(), "```"].join("\n");
}
