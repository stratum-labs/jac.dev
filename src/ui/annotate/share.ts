/** A share of a box (0 to 1, or past either end) as a CSS percentage. */
export const share = (fraction: number) => `${(fraction * 100).toFixed(3)}%`;
