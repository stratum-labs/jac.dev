import * as stylex from "@stylexjs/stylex";

/** Tinted in the model's own colour, which the tokens do not hold. */
export const styles = stylex.create({
  tint: (backgroundColor: string) => ({ backgroundColor }),
});
