import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { MONTHS } from "@/docs/GetStarted/ReleaseNotes/months";

/** One file in notes/: the day it shipped, what shipped, and what it says. */
type Note = {
  day: number;
  /** Its month, as an index into `MONTHS`: 0 for January. */
  month: number;
  year: number;
  title: string;
  body: string;
};

/** The notes of one month, newest first, under the month's heading. */
type NotesMonth = { heading: string; notes: Note[] };

/** Where the notes live, a file each. */
const NOTES = join(process.cwd(), "src/docs/GetStarted/ReleaseNotes/notes");

/** A note's first line: the day it shipped in full, then what shipped, `# 30 November 2026: v0.1.0`. */
const noteHeading = new RegExp(`^# (\\d{1,2}) (${MONTHS.join("|")}) (\\d{4}): (.+)$`);

/**
 * The release notes as the page's Markdown (`{{release-notes}}`): every file
 * in notes/, newest first, a `## Month YYYY` over each month and each note a
 * `### D Month: Title` with its body, the shape the timeline reads. Read each
 * time it's asked, so a note added while the dev server runs shows at once.
 * Notes of the same day keep their files' alphabetical order. A note whose
 * first line isn't its date and title throws, so the build fails.
 */
export function releaseNotesSnippet(): string {
  const files = readdirSync(NOTES).filter((file) => file.endsWith(".md")).sort();
  const notes = files.map(readNote).sort(newestFirst);
  return byMonth(notes)
    .map(({ heading, notes: inMonth }) => [heading, ...inMonth.map(noteMarkdown)].join("\n\n"))
    .join("\n\n");
}

/** A note read from its file: its date and title off its first line, the rest its body. */
function readNote(file: string): Note {
  const [first = "", ...rest] = readFileSync(join(NOTES, file), "utf8").split("\n");
  const match = noteHeading.exec(first);
  if (!match) throw new Error(`A release note opens with "# D Month YYYY: What shipped": ${file} opens with "${first}".`);
  const [, day, month, year, title] = match;
  return { day: Number(day), month: MONTHS.indexOf(month as (typeof MONTHS)[number]), year: Number(year), title, body: rest.join("\n").trim() };
}

/** Orders notes by the day they shipped, the latest first; a stable sort keeps a day's notes as they came. */
function newestFirst(a: Note, b: Note): number {
  return b.year - a.year || b.month - a.month || b.day - a.day;
}

/** Notes in order, gathered into their months. */
function byMonth(notes: ReadonlyArray<Note>): NotesMonth[] {
  const months: NotesMonth[] = [];
  for (const note of notes) {
    const heading = `## ${MONTHS[note.month]} ${note.year}`;
    if (months.at(-1)?.heading === heading) months.at(-1)!.notes.push(note);
    else months.push({ heading, notes: [note] });
  }
  return months;
}

/** A note as an entry under its month: its day and title as a `###`, then its body. */
function noteMarkdown(note: Note): string {
  return `### ${note.day} ${MONTHS[note.month]}: ${note.title}\n\n${note.body}`;
}
