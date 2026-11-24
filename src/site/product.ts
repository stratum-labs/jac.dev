const name = "JAC";

/**
 * What the SDK is, in the words the site uses everywhere. Copy that describes
 * the product lives here, not inside components.
 */
export const product = {
  name,
  packageName: "jac",
  tagline: "The lightweight agent SDK.",
  /** Under the logo in the footer: the short version, the name already beside it. */
  summary: "A lightweight agent SDK for agents and AI products. Build with any model provider, with sessions that stay yours.",
  /** For search results and link previews: the whole pitch, named, in under 160 characters. */
  description: `${name} is a lightweight agent SDK with strong defaults. Build agents and AI products with any model provider, tools, UI-ready events, and sessions that stay yours.`,
  install: "uv add jac",
} as const;
