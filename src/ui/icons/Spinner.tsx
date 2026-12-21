import * as stylex from "@stylexjs/stylex";
import { LoaderCircle } from "lucide-react";

import { styles } from "@/ui/icons/Spinner.styles";

/** A spinning loader icon in the current text colour. */
export function Spinner({ size = 12 }: { size?: number }) {
  return <LoaderCircle size={size} aria-hidden {...stylex.props(styles.root)} />;
}
