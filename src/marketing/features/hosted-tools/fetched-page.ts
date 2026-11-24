import type { Site } from "@/marketing/features/sites/site-favicon";

/** A page the fetch tool read, in reader view: where it's from, its title, its clean text, and how much of it there was. */
export type FetchedPage = {
  site: Site;
  domain: string;
  title: string;
  text: string;
  size: string;
};

/** What the fetch tool hands back for the sample run's page. Sample data. */
export const fetchedPage: FetchedPage = {
  site: "python",
  domain: "docs.python.org",
  title: "What's New In Python 3.13: asyncio",
  text: "asyncio.as_completed() now returns an object that is both an asynchronous iterator and a plain iterator of awaitables. Queues gain a shutdown() method that stops new items being put and wakes any waiting getters.",
  size: "12,408 chars of clean text",
};
