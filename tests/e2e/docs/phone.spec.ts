import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { searchCopy } from "@/docs/CmdK/searchCopy";
import { docsCopy } from "@/docs/docsCopy";
import { navCopy } from "@/site/Header/navCopy";

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

test("on a phone, the docs' page list opens from the header's menu with log in and sign up over it, lights the open page, and closes as a page is followed", async ({ page }) => {
  await page.goto("/docs/runs");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("banner").getByRole("link", { name: navCopy.signup })).toBeHidden();
  const menu = page.getByRole("dialog", { name: docsCopy.pagesLabel });
  await page.getByRole("button", { name: docsCopy.pagesLabel }).click();
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: navCopy.signup })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Runs" })).toHaveAttribute("aria-current", "page");

  await menu.getByRole("link", { name: "Transcripts" }).click();
  await expect(page).toHaveURL(/\/docs\/transcripts$/);
  await expect(menu).toBeHidden();
});

test("on a phone, the docs search opens in the panel below the header, its field focused, and its cross closes it", async ({ page }) => {
  await page.goto("/docs/runs");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: searchCopy.trigger }).click();
  const panel = page.getByRole("dialog", { name: searchCopy.label });
  await expect(panel).toBeVisible();
  await expect(page.getByRole("combobox", { name: searchCopy.label })).toBeFocused();
  // Once it has settled, it fills the screen from the header's rule down.
  await expect.poll(async () => panel.evaluate((element) => [element.getBoundingClientRect().top, element.getBoundingClientRect().bottom])).toEqual([61, 844]);

  await page.keyboard.type("time out");
  await expect(page.getByRole("option").first()).toContainText("Time out");
  await panel.getByRole("button", { name: searchCopy.close }).click();
  await expect(panel).toBeHidden();
});

const panels = [
  { name: "page list", trigger: docsCopy.pagesLabel, label: docsCopy.pagesLabel },
  { name: "search", trigger: searchCopy.trigger, label: searchCopy.label },
];

for (const panel of panels)
  for (const colorScheme of ["light", "dark"] as const)
    test(`on a phone, the docs' open ${panel.name} has no accessibility violations in the ${colorScheme} scheme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/docs/runs");
      await page.waitForLoadState("networkidle");
      await page.getByRole("button", { name: panel.trigger }).click();
      await expect(page.getByRole("dialog", { name: panel.label })).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .include('[role="dialog"]')
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
    });
