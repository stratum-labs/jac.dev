import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";

import { Stack } from "@/ui/primitives/Stack/Stack";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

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

const styles = stylex.create({
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    borderWidth: 0,
    backgroundColor: "transparent",
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.lg,
    outline: "none",
    "::placeholder": { color: color.inkSubtle },
  },
  // Hidden from sight from `media.md`, as <VisuallyHidden> hides, where there's a keyboard's Esc and room to click beside the panel.
  close: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    position: { default: "static", [media.md]: "absolute" },
    width: { default: 32, [media.md]: 1 },
    height: { default: 32, [media.md]: 1 },
    overflow: "hidden",
    clipPath: { default: "none", [media.md]: "inset(50%)" },
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    cursor: "pointer",
    transitionProperty: "color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});
