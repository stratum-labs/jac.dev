import type { NextConfig } from "next";
import withStyleX from "@stylexswc/nextjs-plugin/turbopack";

import { movedPages } from "./src/docs/catalog/movedPages";
import { rsOptions } from "./stylex.config.mjs";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  experimental: {
      optimizePackageImports: ["motion"],
  },
  async redirects() {
    return Object.entries(movedPages).flatMap(([from, to]) => [
      { source: `/docs/${from}`, destination: `/docs/${to}`, permanent: true },
      { source: `/docs/${from}.md`, destination: `/docs/${to}.md`, permanent: true },
    ]);
  },
  // Each docs page as Markdown beside it, as `/docs/quickstart.md`: a route segment can't end in `.md`, so the files live under /docs-markdown.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/docs.md", destination: "/docs-markdown/overview" },
        { source: "/docs/:slug.md", destination: "/docs-markdown/:slug" },
      ],
    };
  },
};

// StyleX runs as an SWC-based (Rust) loader inside Turbopack. No Babel.
// CSS extraction is owned by the PostCSS plugin; see postcss.config.mjs.
export default withStyleX({ rsOptions })(nextConfig);
