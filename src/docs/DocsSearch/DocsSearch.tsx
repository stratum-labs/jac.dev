"use client";

import { type ReactNode, useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import type { SearchHit } from "@/docs/DocsSearch/SearchHit";
import { SearchFooter } from "@/docs/DocsSearch/SearchFooter";
import { SearchPreview } from "@/docs/DocsSearch/SearchPreview";
import { SearchResults } from "@/docs/DocsSearch/SearchResults";
import { searchCopy } from "@/docs/DocsSearch/searchCopy";
import { useDocsSearch } from "@/docs/DocsSearch/useDocsSearch";
import { CommandBody } from "@/ui/CommandPalette/CommandBody";
import { CommandInput } from "@/ui/CommandPalette/CommandInput";
import { CommandPalette } from "@/ui/CommandPalette/CommandPalette";
import { CommandTrigger } from "@/ui/CommandPalette/CommandTrigger";
import { useModifierKey } from "@/ui/CommandPalette/useModifierKey";
import { useOpenShortcut } from "@/ui/CommandPalette/useOpenShortcut";

/**
 * Search across the docs, from the header of every docs page: a field that
 * opens it, or ⌘K anywhere. It lists the pages, then, as the reader types,
 * the sections that match, each previewed beside the list; Enter or a click
 * opens the section where it starts.
 * @param brand The site's mark, for the footer's left end: the docs can't draw the site's own components, so the layout hands it in.
 */
export function DocsSearch({ brand }: { brand: ReactNode }) {
  const [open, setOpen] = useState(false);
  const search = useDocsSearch(open);
  const router = useRouter();
  const modifier = useModifierKey();
  const toggle = useCallback(() => setOpen((was) => !was), []);
  useOpenShortcut("k", toggle);
  const choose = (hit: SearchHit) => {
    setOpen(false);
    router.push(hit.section.href);
  };
  return (
    <CommandPalette
      open={open}
      onOpenChange={setOpen}
      label={searchCopy.label}
      trigger={<CommandTrigger label={searchCopy.trigger} shortcut={`${modifier}K`} />}
      items={search.hits}
      query={search.query}
      onQueryChange={search.setQuery}
      onHighlight={search.highlight}
    >
      <CommandInput label={searchCopy.label} placeholder={searchCopy.placeholder} closeLabel={searchCopy.close} />
      <CommandBody list={<SearchResults search={search} onChoose={choose} />} preview={<SearchPreview hit={search.highlighted} />} previewLabel={searchCopy.preview} />
      <SearchFooter brand={brand} />
    </CommandPalette>
  );
}
