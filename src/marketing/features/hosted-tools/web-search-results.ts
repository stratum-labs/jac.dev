import type { Site } from "@/marketing/features/sites/site-favicon";

/** One web search hit, as a results page lists it. */
export type SearchResult = {
  site: Site;
  url: string;
  title: string;
  snippet: string;
};

/** What the web search tool hands back for the sample run's query. Sample data. */
export const webSearchResults: ReadonlyArray<SearchResult> = [
  {
    site: "python",
    url: "docs.python.org › 3.13 › whatsnew",
    title: "What's New In Python 3.13",
    snippet: "asyncio: Queue.shutdown(), as_completed() as an async iterator…",
  },
  {
    site: "github",
    url: "github.com › python › cpython › pull",
    title: "gh-104228: Add Server.close_clients()",
    snippet: "Close or abort every client connection when a server shuts down.",
  },
  {
    site: "python",
    url: "blog.python.org › 2024 › 10",
    title: "Python 3.13.0 is now available",
    snippet: "A new interactive interpreter, free-threaded builds, and more.",
  },
];
