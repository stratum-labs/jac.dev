import { docsSnippets } from "@/docs/md/snippets/docsSnippets";

/** Fills each `{{name}}` line of a page with the snippet of that name, and any a snippet holds in turn (a release note's `{{install}}`). An unknown name throws, so a typo fails the build. */
export function expandSnippets(markdown: string): string {
  return markdown.replace(/^\{\{([\w:-]+)\}\}$/gm, (_, name: string) => {
    const snippet = docsSnippets[name];
    if (snippet === undefined) throw new Error(`No docs snippet is named "${name}".`);
    return expandSnippets(snippet);
  });
}
