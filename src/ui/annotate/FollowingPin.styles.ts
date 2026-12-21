import * as stylex from "@stylexjs/stylex";

const base = stylex.create({
  root: { position: "absolute", top: 0, left: 0, width: "max-content" },
});

const alignStyles = stylex.create({
  center: { transform: "translate(-50%, -50%)" },
  top: { transform: "translateX(-50%)" },
  bottom: { transform: "translate(-50%, -100%)" },
  "top-left": { transform: "none" },
  "top-right": { transform: "translateX(-100%)" },
  "bottom-left": { transform: "translateY(-100%)" },
  "bottom-right": { transform: "translate(-100%, -100%)" },
  left: { transform: "translateY(-50%)" },
  right: { transform: "translate(-100%, -50%)" },
});

/** What `FollowingPin` draws with: `base`, always, then a map per prop it takes (`align`), which types that prop. */
export const styles = { base, align: alignStyles };
