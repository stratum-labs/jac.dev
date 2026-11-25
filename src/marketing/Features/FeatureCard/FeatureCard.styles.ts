import * as stylex from "@stylexjs/stylex";

/**
 * How far a card's visual rises above the card. The card keeps that much room
 * above itself, so cards stack without visuals running into the row above.
 */
const PEEK = 64;

/**
 * The card starts `PEEK` down its cell, and its stage rises back up by as
 * much; a link to the card stops `PEEK` short of it, so the whole visual shows.
 */
export const styles = stylex.create({
  card: { height: `calc(100% - ${PEEK}px)`, marginTop: PEEK, scrollMarginTop: PEEK },
  stage: { marginTop: -PEEK },
});
