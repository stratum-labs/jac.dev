/**
 * Reads the live value of a StyleX variable (`color.accent` is the string
 * `var(--x123)` at runtime) for code that cannot use CSS, like canvas.
 *
 * @param element Where to read it: a token can take a different value under a different scheme or theme.
 * @param token The StyleX variable, such as `color.accent`.
 */
export function resolveToken(element: Element, token: string): string {
  const name = token.match(/var\((--[^),\s]+)/)?.[1];
  if (!name) return token;
  return getComputedStyle(element).getPropertyValue(name).trim();
}
