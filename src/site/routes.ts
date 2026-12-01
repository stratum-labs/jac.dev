/**
 * Every URL the marketing site links to. Docs, API reference, and the dashboard
 * are separate surfaces that will live under these paths.
 */
export const routes = {
  home: "/",
  docs: "/docs",
  quickstartDocs: "/docs/quickstart",
  apiReference: "/docs/api-reference",
  releaseNotes: "/docs/release-notes",
  login: "/login",
  signup: "/signup",
  dashboard: "/dashboard",
  apiKeys: "/dashboard/keys",
  contact: "mailto:hello@stratumlabs.ai",
  terms: "/legal/terms",
  privacy: "/legal/privacy",
  status: "/status",
} as const;
