"use client";

import type { ReactNode } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";

import { BarPanel } from "@/ui/BarPanel/BarPanel";
import { CommandDialog } from "@/ui/CommandPalette/shell/CommandDialog";
import { usePanelLayout } from "@/ui/CommandPalette/shell/usePanelLayout";

type CommandPaletteProps<Item> = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Its accessible name, read as it opens. */
  label: string;
  /** What opens it, a <CommandTrigger>, kept in the page where it's placed. */
  trigger: ReactNode;
  /** The items listed, in order, already matched to the query: each <CommandItem> takes one as its value. */
  items: ReadonlyArray<Item>;
  query: string;
  onQueryChange: (query: string) => void;
  /** Hears of the item the keyboard or pointer lands on, or `undefined` when it leaves the list. */
  onHighlight: (item: Item | undefined) => void;
  /** Its parts, top to bottom: a <CommandInput>, a <CommandBody>, a <CommandFooter>. */
  children: ReactNode;
};

/**
 * A search over a list, on Base UI's dialog and autocomplete: in a panel over
 * the page on a wide screen, in a <BarPanel> below the top bar on a phone.
 * Focus held inside, Esc or a press beside it to close, focus back on the
 * trigger after, and arrow keys through the list with the input keeping focus.
 * The list is the caller's to match: it shows `items` as given.
 */
export function CommandPalette<Item>({ open, onOpenChange, label, trigger, items, query, onQueryChange, onHighlight, children }: CommandPaletteProps<Item>) {
  const Shell = usePanelLayout() ? BarPanel : CommandDialog;
  return (
    <Shell open={open} onOpenChange={onOpenChange} label={label} trigger={trigger}>
      <Autocomplete.Root
        open
        inline
        items={[...items]}
        filter={null}
        value={query}
        onValueChange={(next) => onQueryChange(next)}
        onItemHighlighted={(item) => onHighlight(item as Item | undefined)}
        autoHighlight="always"
        keepHighlight
      >
        {children}
      </Autocomplete.Root>
    </Shell>
  );
}
