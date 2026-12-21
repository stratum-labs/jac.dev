import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";

import { styles } from "@/ui/CommandPalette/CommandInput.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

type CommandInputProps = {
  /** The field's accessible name. */
  label: string;
  placeholder: string;
  /** The close button's name. On a phone it's a cross at the field's end; from `media.md` it's there for screen readers alone, Esc or a click beside the panel closing it for everyone else. */
  closeLabel: string;
};

/** A <CommandPalette>'s search field across its top, large and plain, a cross to close it at its end on a phone. */
export function CommandInput({ label, placeholder, closeLabel }: CommandInputProps) {
  return (
    <Stack direction="row" align="center" gap="sm" paddingInline="lg" height={60} ruled="bottom">
      <Autocomplete.Input aria-label={label} placeholder={placeholder} {...stylex.props(styles.input)} />
      <Dialog.Close aria-label={closeLabel} {...stylex.props(styles.close)}>
        <X size={16} aria-hidden />
      </Dialog.Close>
    </Stack>
  );
}
