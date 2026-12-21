import * as stylex from "@stylexjs/stylex";

const base = stylex.create({
  lead: { maxWidth: "52ch" },
});

const alignStyles = stylex.create({
  start: { alignItems: "flex-start", textAlign: "start" },
  center: { alignItems: "center", textAlign: "center" },
});

/** What `SectionHeading` draws with: `base`, always, then a map per prop it takes (`align`), which types that prop. */
export const styles = { base, align: alignStyles };
