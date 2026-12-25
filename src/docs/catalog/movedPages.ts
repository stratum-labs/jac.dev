/**
 * Docs pages that moved, by old slug, to the slug they're at now: the old
 * `/docs/<slug>` and `/docs/<slug>.md` redirect to the new for good (the
 * redirects in next.config.ts), so links and search results from before land.
 */
export const movedPages: Readonly<Record<string, string>> = {
  "web-search": "search-web",
  "fetch-page": "fetch-url",
};
