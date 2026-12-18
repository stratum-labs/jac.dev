import { expect, test } from "@playwright/test";

import { budgets } from "../budgets";
import { measureHeroEntry } from "./measureHeroEntry";
import { phoneTest } from "./phoneTest";
import { softwareRenderer } from "./softwareRenderer";

test("the hero opens without compiling mid-drop, on a desktop", async ({ page }, testInfo) => {
  const entry = await measureHeroEntry(page);
  await testInfo.attach("hero-entry", { body: JSON.stringify(entry), contentType: "application/json" });
  expect(entry.lateCompiles).toBe(budgets.heroEntry.lateCompiles);
});

phoneTest("the hero drops without a skip on a throttled phone", async ({ page }, testInfo) => {
  const entry = await measureHeroEntry(page);
  await testInfo.attach("hero-entry", { body: JSON.stringify(entry), contentType: "application/json" });
  expect(entry.lateCompiles).toBe(budgets.heroEntry.lateCompiles);
  test.skip(await softwareRenderer(page), "WebGL is on a software renderer here: frame timings mean nothing.");
  expect(entry.largestGap).toBeLessThan(budgets.heroEntry.phoneLargestGap);
});
