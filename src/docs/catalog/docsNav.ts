/** A page in the docs' sidebar: its slug, and the action its header offers, if any (`apiKey`: a "Get API key" button). */
export type DocsNavPage = { slug: string; action?: "apiKey" };

/**
 * The docs' pages in sidebar order, under their group. A slug names the page's
 * URL (`/docs/streaming-events`) and, with its group, its folder and Markdown
 * (`Agents/StreamingEvents/streamingEvents.md`); `overview` is the docs' home, at `/docs`.
 */
export const docsNav: ReadonlyArray<{ group: string; pages: ReadonlyArray<DocsNavPage> }> = [
  {
    group: "Get started",
    pages: [
      { slug: "overview" },
      { slug: "quickstart", action: "apiKey" },
      { slug: "providers" },
      { slug: "pricing", action: "apiKey" },
      { slug: "release-notes", action: "apiKey" },
    ],
  },
  {
    group: "Agents",
    pages: [
      { slug: "agents" },
      { slug: "runs" },
      { slug: "streaming-events" },
      { slug: "ui-labels" },
      { slug: "usage-and-cost" },
      { slug: "transcripts" },
    ],
  },
  {
    group: "Tools",
    pages: [
      { slug: "tools", action: "apiKey" },
      { slug: "your-tools" },
      { slug: "client-tools" },
      { slug: "web-search", action: "apiKey" },
      { slug: "fetch-page", action: "apiKey" },
      { slug: "watch-youtube", action: "apiKey" },
    ],
  },
  {
    group: "Reference",
    pages: [{ slug: "python-reference" }, { slug: "typescript" }, { slug: "errors" }, { slug: "faq" }, { slug: "api-reference" }],
  },
];
