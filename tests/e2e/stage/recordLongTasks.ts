import type { Page } from "@playwright/test";

/**
 * Starts recording every long task from the page's first script on, and
 * returns a reader for their durations so far. Call before navigating.
 */
export async function recordLongTasks(page: Page): Promise<() => Promise<number[]>> {
  await page.addInitScript(() => {
    const durations: number[] = [];
    Object.assign(window, { __longTasks: durations });
    new PerformanceObserver((list) => list.getEntries().forEach((entry) => durations.push(entry.duration))).observe({
      type: "longtask",
      buffered: true,
    });
  });
  return () => page.evaluate(() => (window as unknown as { __longTasks: number[] }).__longTasks);
}
