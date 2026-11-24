import { expect, test } from "@playwright/test";

import { stageMarks } from "./stage-marks";
import { watchBlankFrames } from "./watch-blank-frames";

/** Drags the window narrower and back, as a person resizing it would: one size a frame. */
async function dragResize(page: import("@playwright/test").Page) {
  const widths = [];
  for (let width = 1440; width >= 1040; width -= 25) widths.push(width);
  for (const width of [...widths, ...widths.reverse()]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  }
}

for (const path of ["/", "/missing-page"]) {
  test(`resizing never paints the 3D stage blank on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect.poll(async () => (await stageMarks(page)).some((mark) => /^Three jacks/.test(mark.label))).toBe(true);
    const samples = await watchBlankFrames(page);
    await dragResize(page);
    const lit = await samples();
    expect(lit.length).toBeGreaterThan(10);
    expect(lit.filter((pixels) => pixels === 0)).toHaveLength(0);
  });
}
