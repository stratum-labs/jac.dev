const name = "JAC";
/** What you install, on PyPI and npm alike: `jac` is taken on both. */
const distribution = "jac-ai";

/**
 * What the SDK is, in the words the site uses everywhere. Copy that describes
 * the product lives here, not inside components.
 */
export const product = {
  name,
  /**
   * The package's names: what you install, and what code imports. Python
   * imports `jac` whatever the distribution is called; npm imports what it
   * installs, so TypeScript imports `jac-ai` until npm's `jac` is ours.
   */
  packages: {
    distribution,
    pythonImport: "jac",
    typescriptImport: distribution,
  },
  tagline: "The agent SDK for any provider.",
  /** Under the logo in the footer: the short version, the name already beside it. */
  summary: "An agent SDK for any provider. Build agents and AI products, with sessions that stay yours.",
  /** For search results and link previews: the whole pitch, named, in under 160 characters. */
  description: `${name} is an agent SDK that plugs into the provider of your choice. Build agents and AI products with tools, UI-ready events, and sessions that stay yours.`,
  install: `pip install ${distribution}`,
} as const;
