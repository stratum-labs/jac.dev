import { expect, type Locator, type Page, test } from "@playwright/test";

import { budgets } from "../budgets";
import { frameIntervals } from "./frameIntervals";
import { softwareRenderer } from "./softwareRenderer";
import { stageMarks } from "./stageMarks";

/** Frames timed per test: three seconds at 60 frames a second. */
const FRAMES = 180;

/** The point on `canvas` nearest its middle where a press grabs a sticker, found by pointing about it as a visitor would until the cursor changes: to a grab, or to a pointer for a sticker that can be clicked too. */
async function grabPoint(page: Page, canvas: Locator): Promise<{ x: number; y: number }> {
  const box = await canvas.boundingBox();
  if (!box) throw new Error("The models stage has no box on screen.");
  const spots = [];
  for (let across = 0.1; across < 1; across += 0.05) for (let down = 0.1; down < 1; down += 0.05) spots.push({ x: box.x + box.width * across, y: box.y + box.height * down });
  spots.sort((first, second) => Math.hypot(first.x - box.x - box.width / 2, first.y - box.y - box.height / 2) - Math.hypot(second.x - box.x - box.width / 2, second.y - box.y - box.height / 2));
  for (const spot of spots) {
    await page.mouse.move(spot.x, spot.y);
    if (["grab", "pointer"].includes(await canvas.evaluate((element) => element.style.cursor))) return spot;
  }
  throw new Error("No sticker on the models stage offers a grab.");
}

/** Slides the pressed sticker round and round a circle `radius` pixels across, a step at a time, as a hand stirring it about, until `timing` has its frames; then gives them. */
async function stirWhile(page: Page, from: { x: number; y: number }, radius: number, timing: Promise<number[]>): Promise<number[]> {
  let done = false;
  void timing.then(() => (done = true));
  for (let step = 1; !done; step++) {
    const angle = (step / 40) * 2 * Math.PI;
    await page.mouse.move(from.x + radius * Math.sin(angle), from.y + radius * (1 - Math.cos(angle)));
  }
  return timing;
}

test("the hero animates at a steady frame rate", async ({ page }) => {
  await page.goto("/");
  test.skip(await softwareRenderer(page), "WebGL is on a software renderer here: frame timings mean nothing.");
  await expect.poll(async () => (await stageMarks(page)).some((mark) => /^Three jacks/.test(mark.label))).toBe(true);
  const intervals = await frameIntervals(page, FRAMES);
  expect(intervals[Math.floor(intervals.length / 2)]).toBeLessThan(budgets.frameMedian);
  expect(intervals[Math.floor(intervals.length * 0.95)]).toBeLessThan(budgets.frameP95);
});

test("sliding a sticker about the models desk keeps a steady frame rate", async ({ page }) => {
  await page.goto("/");
  test.skip(await softwareRenderer(page), "WebGL is on a software renderer here: frame timings mean nothing.");
  const section = page.locator("#models");
  await section.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await stageMarks(page)).some((mark) => /^Provider stickers/.test(mark.label))).toBe(true);
  const canvas = section.locator("canvas").last();
  const from = await grabPoint(page, canvas);
  await page.mouse.down();
  const intervals = await stirWhile(page, from, 80, frameIntervals(page, FRAMES));
  // Still held at the end, so every frame timed was a sticker sliding.
  await expect.poll(() => canvas.evaluate((element) => element.style.cursor)).toBe("grabbing");
  await page.mouse.up();
  expect(intervals[Math.floor(intervals.length / 2)]).toBeLessThan(budgets.frameMedian);
  expect(intervals[Math.floor(intervals.length * 0.95)]).toBeLessThan(budgets.frameP95);
});
