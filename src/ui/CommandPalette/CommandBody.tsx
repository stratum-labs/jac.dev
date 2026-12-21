import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/CommandPalette/CommandBody.styles";

type CommandBodyProps = {
  /** The <CommandList>, on the left. */
  list: ReactNode;
  /** What the highlighted item holds, on the right once there's room for both. */
  preview: ReactNode;
  /** The preview's accessible name: it's a region the keyboard can reach, to scroll it. */
  previewLabel: string;
};

/** A <CommandPalette>'s middle: its list beside a preview of the item highlighted in it, each scrolling on its own. */
export function CommandBody({ list, preview, previewLabel }: CommandBodyProps) {
  return (
    <div {...stylex.props(styles.body)}>
      {list}
      <section aria-label={previewLabel} tabIndex={0} {...stylex.props(styles.preview)}>
        {preview}
      </section>
    </div>
  );
}
