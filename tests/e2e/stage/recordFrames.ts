import type { Page } from "@playwright/test";

/**
 * Starts recording when every animation frame begins, from the page's first
 * script on, and returns a reader for the timestamps so far, in milliseconds
 * from navigation. Call before navigating.
 */
export async function recordFrames(page: Page): Promise<() => Promise<number[]>> {
  await page.addInitScript(() => {
    const frames: number[] = [];
    Object.assign(window, { __frames: frames });
    const tick = (now: number) => {
      frames.push(now);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  return () => page.evaluate(() => (window as unknown as { __frames: number[] }).__frames);
}
