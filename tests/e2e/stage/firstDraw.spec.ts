import { expect, test } from "@playwright/test";

import { budgets } from "../budgets";
import { recordLongTasks } from "./recordLongTasks";
import { stageMarks } from "./stageMarks";

const HERO = /^Three jacks/;
const STICKERS = /^Provider stickers/;

test("the hero's stage draws its first frame within budget, meshing without blocking", async ({ page }) => {
  const longTasks = await recordLongTasks(page);
  await page.goto("/");
  await expect.poll(async () => (await stageMarks(page)).find((mark) => HERO.test(mark.label))?.shownAt).toBeDefined();
  const hero = (await stageMarks(page)).find((mark) => HERO.test(mark.label))!;
  expect(hero.shownAt).toBeLessThan(budgets.firstDraw);
  expect(hero.meshMs).toBeLessThan(budgets.mesh);
  await page.waitForTimeout(1500);
  expect(Math.max(0, ...(await longTasks()).map((task) => task.duration))).toBeLessThan(budgets.longTask);
});

test("a stage below the fold costs nothing at load and draws as it is approached", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(1500);
  expect((await stageMarks(page)).some((mark) => STICKERS.test(mark.label))).toBe(false);
  const start = await page.evaluate(() => performance.now());
  await page.getByRole("heading", { name: /Pass any client/ }).scrollIntoViewIfNeeded();
  await expect.poll(async () => (await stageMarks(page)).find((mark) => STICKERS.test(mark.label))?.shownAt).toBeDefined();
  const stickers = (await stageMarks(page)).find((mark) => STICKERS.test(mark.label))!;
  expect(stickers.shownAt! - start).toBeLessThan(budgets.drawOnApproach);
});

test("the 404's stage draws its first frame within budget", async ({ page }) => {
  await page.goto("/missing-page");
  await expect.poll(async () => (await stageMarks(page)).find((mark) => HERO.test(mark.label))?.shownAt).toBeDefined();
  const scene = (await stageMarks(page)).find((mark) => HERO.test(mark.label))!;
  expect(scene.shownAt).toBeLessThan(budgets.firstDraw);
});
