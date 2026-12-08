import type { Token } from "marked";

import { MONTHS } from "@/docs/GetStarted/ReleaseNotes/months";
import type { DocsBlock } from "@/docs/md/parseDocsMarkdown";

/** A dated entry on the release notes: the day it shipped, its title, and what it says. */
export type TimelineEntry = {
  /** Its heading's anchor: `30-november-steer-a-run`. */
  id: string;
  /** The day it shipped, as `YYYY-MM-DD`, for `<time>`. */
  date: string;
  /** The day as its heading writes it: "30 November". */
  dateLabel: string;
  /** Its title's inline tokens, the date taken off. */
  title: Token[];
  blocks: DocsBlock[];
};

/** A month on the release notes, its entries newest first. */
export type TimelineMonth = { id: string; title: string; entries: TimelineEntry[] };

/** A month's heading: the month and its year, `November 2026`. */
const monthHeading = new RegExp(`^(${MONTHS.join("|")}) (\\d{4})$`);

/** How an entry's heading opens: its day and month, then a colon, `30 November: `. */
const entryDate = new RegExp(`^(\\d{1,2}) (${MONTHS.join("|")}):\\s+`);

/**
 * The release notes' blocks as a timeline: each `##` a month (`## November
 * 2026`), each `###` under it an entry that opens with its day
 * (`### 30 November: Steer a run`), and everything after an entry its body.
 * A heading that breaks the pattern, or a block before the first entry, throws,
 * so the build fails rather than the page.
 */
export function releaseTimeline(blocks: ReadonlyArray<DocsBlock>): TimelineMonth[] {
  const months: Array<TimelineMonth & { month: string; year: string }> = [];
  for (const block of blocks) {
    const month = months.at(-1);
    if (block.kind === "heading" && block.depth === 2) months.push(timelineMonth(block));
    else if (block.kind === "heading" && month) month.entries.push(timelineEntry(block, month));
    else if (block.kind !== "heading" && month?.entries.length) month.entries.at(-1)!.blocks.push(block);
    else throw new Error(`Release notes open each month with "## Month YYYY" and each entry with "### D Month: Title": ${block.kind === "heading" ? block.text : block.kind} is out of place.`);
  }
  return months.map(({ id, title, entries }) => ({ id, title, entries }));
}

/** A `##` heading as a month, its month and year kept for its entries' dates. */
function timelineMonth(heading: Extract<DocsBlock, { kind: "heading" }>): TimelineMonth & { month: string; year: string } {
  const match = monthHeading.exec(heading.text);
  if (!match) throw new Error(`A release notes month is "## Month YYYY": got "${heading.text}".`);
  return { id: heading.id, title: heading.text, month: match[1], year: match[2], entries: [] };
}

/** A `###` heading as an entry under its month: its date read off its opening, the rest its title. */
function timelineEntry(heading: Extract<DocsBlock, { kind: "heading" }>, month: { month: string; year: string }): TimelineEntry {
  const match = entryDate.exec(heading.text);
  if (!match) throw new Error(`A release notes entry opens with its day: "### 30 November: Title". Got "${heading.text}".`);
  if (match[2] !== month.month) throw new Error(`"${heading.text}" sits under ${month.month} ${month.year}.`);
  const monthNumber = String(MONTHS.indexOf(match[2] as (typeof MONTHS)[number]) + 1).padStart(2, "0");
  return {
    id: heading.id,
    date: `${month.year}-${monthNumber}-${match[1].padStart(2, "0")}`,
    dateLabel: `${match[1]} ${match[2]}`,
    title: withoutDate(heading.tokens, match[0]),
    blocks: [],
  };
}

/** A heading's tokens with its opening date taken off the first, which is the plain text that holds it. */
function withoutDate(tokens: ReadonlyArray<Token>, opening: string): Token[] {
  const [first, ...rest] = tokens;
  if (first?.type !== "text" || !first.raw.startsWith(opening)) throw new Error(`An entry's date is plain text: "${opening}".`);
  const text = first.raw.slice(opening.length);
  return text ? [{ ...first, raw: text, text }, ...rest] : rest;
}
