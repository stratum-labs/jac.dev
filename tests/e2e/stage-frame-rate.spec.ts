import { expect, test } from "@playwright/test";

import { budgets } from "./budgets";
import { softwareRenderer } from "./software-renderer";
import { stageMarks } from "./stage-marks";

test("the hero animates at a steady frame rate", async ({ page }) => {
  await page.goto("/");
  test.skip(await softwareRenderer(page), "WebGL is on a software renderer here: frame timings mean nothing.");
  await expect.poll(async () => (await stageMarks(page)).some((mark) => /^Three jacks/.test(mark.label))).toBe(true);
  const intervals = await page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const out: number[] = [];
        let last = 0;
        const tick = (now: number) => {
          if (last) out.push(now - last);
          last = now;
          if (out.length < 180) requestAnimationFrame(tick);
          else resolve(out.sort((a, b) => a - b));
        };
        requestAnimationFrame(tick);
      }),
  );
  expect(intervals[Math.floor(intervals.length / 2)]).toBeLessThan(budgets.frameMedian);
  expect(intervals[Math.floor(intervals.length * 0.95)]).toBeLessThan(budgets.frameP95);
});
