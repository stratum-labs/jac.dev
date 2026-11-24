/** A name in kebab-case, as its file is named: `MockWindowBar` is `mock-window-bar`, `HERO_BALL_INDEX` is `hero-ball`. */
export function kebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}
