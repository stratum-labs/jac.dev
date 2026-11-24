import type { ReactNode } from "react";

import { FetchedPageCard } from "@/marketing/Features/hostedTools/ToolResult/FetchedPageCard/FetchedPageCard";
import { SearchResults } from "@/marketing/Features/hostedTools/ToolResult/SearchResults/SearchResults";
import { fetchedPage } from "@/marketing/Features/hostedTools/ToolResult/FetchedPageCard/fetchedPage";
import { webSearchResults } from "@/marketing/Features/hostedTools/ToolResult/SearchResults/webSearchResults";
import { watchedVideo } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/watchedVideo";
import { WatchedVideoCard } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/WatchedVideoCard";

const results: Record<string, ReactNode> = {
  search: <SearchResults results={webSearchResults} />,
  fetch: <FetchedPageCard page={fetchedPage} />,
  watch: <WatchedVideoCard video={watchedVideo} />,
};

/** What hosted tool `tool` handed back, shown as an app would show it. */
export function ToolResult({ tool }: { tool: string }) {
  return results[tool];
}
