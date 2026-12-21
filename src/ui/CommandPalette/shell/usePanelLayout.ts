import { useSyncExternalStore } from "react";

/** `media.md`'s query: StyleX inlines its consts into the CSS alone, so script spells it out. */
const WIDE = "(min-width: 900px)";

function subscribe(onChange: () => void): () => void {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readPanel(): boolean {
  return !window.matchMedia(WIDE).matches;
}

/** Whether a <CommandPalette> opens in a <BarPanel> below the top bar: below `media.md`, where its preview has no room beside the list. The server draws the dialog. */
export function usePanelLayout(): boolean {
  return useSyncExternalStore(subscribe, readPanel, () => false);
}
