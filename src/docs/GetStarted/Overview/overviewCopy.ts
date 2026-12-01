import { routes } from "@/site/routes";

/**
 * The docs overview's words, section by section: the hero and the topics it
 * tabs through, the hosted tools' cards (their prices come from billing), and
 * the resources beside the page list.
 */
export const overviewCopy = {
  hero: {
    before: "Get started",
    after: " with JAC",
    lead: "Jump straight in by defining an agent and streaming its run, then give it tools to do real work.",
    primary: { label: "Get API key", href: routes.signup },
    secondary: { label: "Quickstart", href: "/docs/quickstart" },
    topicsLabel: "Topics",
    topics: [
      { id: "agents", label: "Agents" },
      { id: "events", label: "Events" },
      { id: "tools", label: "Tools" },
    ],
  },
  tools: {
    title: "Hosted tools",
    lead: "Tools every agent needs, run by JAC and billed per call to your API key. Add one to an agent's tools and it's ready.",
    primary: { label: "Add to an agent", href: "/docs/tools#give-an-agent-tools" },
    secondary: { label: "Pricing", href: "/#pricing" },
    cards: {
      search: {
        title: "Web search",
        description: "Ranked results from across the web, for an agent that has to look something up.",
        stats: [
          { label: "Returns", value: "Up to 100 results" },
          { label: "Its step", value: "Searching the web" },
          { label: "Detail", value: "The query" },
        ],
      },
      fetch: {
        title: "Fetch page",
        description: "Any public HTTPS page, cleaned down to the text an agent can read.",
        stats: [
          { label: "Returns", value: "Readable text and title" },
          { label: "Its step", value: "Fetching page" },
          { label: "Detail", value: "Host and path" },
        ],
      },
      watch: {
        title: "Watch YouTube",
        description: "A video's full transcript, timestamped and ready to cite.",
        stats: [
          { label: "Returns", value: "Transcript and title" },
          { label: "Its step", value: "Watching" },
          { label: "Detail", value: "The video's title" },
        ],
      },
    },
    price: "Price",
  },
  explore: {
    title: "Explore the JAC docs",
    resources: {
      title: "Resources",
      links: [
        { label: "Release notes", href: routes.releaseNotes },
        { label: "llms.txt", href: "/llms.txt" },
        { label: "Every page, for LLMs", href: "/llms-full.txt" },
        { label: "Pricing", href: "/#pricing" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
  },
} as const;
