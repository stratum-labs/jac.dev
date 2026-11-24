import type { ReactNode } from "react";

import { FetchedPageCard } from "@/marketing/features/hosted-tools/fetched-page-card";
import { SearchResults } from "@/marketing/features/hosted-tools/search-results";
import { fetchedPage } from "@/marketing/features/hosted-tools/fetched-page";
import { webSearchResults } from "@/marketing/features/hosted-tools/web-search-results";
import { watchedVideo } from "@/marketing/features/hosted-tools/watched-video";
import { WatchedVideoCard } from "@/marketing/features/hosted-tools/watched-video-card";

const results: Record<string, ReactNode> = {
  search: <SearchResults results={webSearchResults} />,
  fetch: <FetchedPageCard page={fetchedPage} />,
  watch: <WatchedVideoCard video={watchedVideo} />,
};

/** What hosted tool `tool` handed back, shown as an app would show it. */
export function ToolResult({ tool }: { tool: string }) {
  return results[tool];
}
