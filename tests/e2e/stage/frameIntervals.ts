import type { Page } from "@playwright/test";

/**
 * Starts timing the page's next `count` animation frames, and resolves once
 * they're drawn: the gaps between them in milliseconds, shortest first.
 */
export function frameIntervals(page: Page, count: number): Promise<number[]> {
  return page.evaluate(
    (wanted) =>
      new Promise<number[]>((resolve) => {
        const gaps: number[] = [];
        let last = 0;
        const tick = (now: number) => {
          if (last) gaps.push(now - last);
          last = now;
          if (gaps.length < wanted) requestAnimationFrame(tick);
          else resolve(gaps.sort((first, second) => first - second));
        };
        requestAnimationFrame(tick);
      }),
    count,
  );
}
