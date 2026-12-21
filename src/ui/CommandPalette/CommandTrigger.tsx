import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import { Search } from "lucide-react";

import { styles } from "@/ui/CommandPalette/CommandTrigger.styles";
import { Kbd } from "@/ui/primitives/Kbd/Kbd";

type CommandTriggerProps = {
  /** What it searches, shown where there's room and always its accessible name. */
  label: string;
  /** The shortcut that opens it too, as its keys read (⌘K). */
  shortcut: string;
};

/** What opens a <CommandPalette>: a search field's look, its shortcut at the end; on a phone, the bare magnifier, larger. */
export function CommandTrigger({ label, shortcut }: CommandTriggerProps) {
  return (
    <Dialog.Trigger aria-label={label} {...stylex.props(styles.trigger)}>
      <Search size={14} aria-hidden {...stylex.props(styles.icon)} />
      <span {...stylex.props(styles.wide)}>{label}</span>
      <Kbd xstyle={[styles.wide, styles.shortcut]}>{shortcut}</Kbd>
    </Dialog.Trigger>
  );
}
