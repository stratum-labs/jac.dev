import type { Page } from "@playwright/test";

/** A task that blocked the main thread for over 50 ms: when it began and how long it ran, in milliseconds from navigation. */
export type LongTask = { startTime: number; duration: number };

/**
 * Starts recording every long task from the page's first script on, and
 * returns a reader for those so far. Call before navigating.
 */
export async function recordLongTasks(page: Page): Promise<() => Promise<LongTask[]>> {
  await page.addInitScript(() => {
    const tasks: { startTime: number; duration: number }[] = [];
    Object.assign(window, { __longTasks: tasks });
    new PerformanceObserver((list) => list.getEntries().forEach(({ startTime, duration }) => tasks.push({ startTime, duration }))).observe({
      type: "longtask",
      buffered: true,
    });
  });
  return () => page.evaluate(() => (window as unknown as { __longTasks: { startTime: number; duration: number }[] }).__longTasks);
}
