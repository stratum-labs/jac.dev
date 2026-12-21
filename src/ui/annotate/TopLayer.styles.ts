import * as stylex from "@stylexjs/stylex";

import { layer } from "@/ui/tokens/layer.stylex";

/** What `TopLayer` draws with. */
export const styles = stylex.create({
  // A size container, so a FollowingPin can place itself by shares of it in a transform.
  root: { position: "absolute", zIndex: layer.annotation, pointerEvents: "none", containerType: "size" },
  at: (top: number, left: number, width: number, height: number) => ({ top, left, width, height }),
});
