import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** What `SequenceDiagram` draws with. */
export const styles = stylex.create({
  figure: { display: "grid", gap: space.sm, margin: 0 },
  list: { listStyle: "none", margin: 0, padding: 0 },
});
