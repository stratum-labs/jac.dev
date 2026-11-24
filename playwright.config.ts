import { defineConfig } from "@playwright/test";

const PORT = 3100;

/**
 * Regression tests against the production build: performance, sections,
 * accessibility and Lighthouse. One worker, so measurements never compete
 * for the machine. Runs the locally installed Chrome; no browser download.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 90_000,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: `bunx next start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
