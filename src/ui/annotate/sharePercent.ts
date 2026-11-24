/** A share of a box (0 to 1, or past either end) as a CSS percentage. */
export const sharePercent = (share: number) => `${(share * 100).toFixed(3)}%`;
