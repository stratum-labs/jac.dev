import { expect, test } from "@playwright/test";

import { ctaCopy } from "@/marketing/cta/cta-copy";
import { faqCopy } from "@/marketing/faq/faq-copy";
import { questions } from "@/marketing/faq/questions";
import { featureCopy } from "@/marketing/features/feature-copy";
import { modelsCopy } from "@/marketing/models/models-copy";
import { pricingCopy } from "@/marketing/pricing/pricing-copy";
import { quickstartCopy } from "@/marketing/quickstart/quickstart-copy";

/** The home page's section headings, top to bottom. */
const headings = [
  /Build agents\s*in minutes/,
  quickstartCopy.title,
  modelsCopy.title,
  featureCopy.title,
  pricingCopy.title,
  ctaCopy.title,
  faqCopy.title,
];

test("every section of the home page renders, in order, with no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => response.status() >= 400 && errors.push(`${response.status()} ${response.url()}`));

  await page.goto("/");
  const tops: number[] = [];
  for (const name of headings) {
    const heading = page.getByRole("heading", { name, exact: typeof name === "string" }).first();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    tops.push(await heading.evaluate((element) => element.getBoundingClientRect().top + window.scrollY));
  }
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);
  for (const card of featureCopy.cards) await expect(page.getByRole("heading", { name: card.title })).toBeVisible();
  expect(errors).toEqual([]);
});

test("the FAQ is published as FAQPage structured data", async ({ page }) => {
  await page.goto("/");
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  const faq = schemas.map((text) => JSON.parse(text)).find((schema) => schema["@type"] === "FAQPage");
  expect(faq?.mainEntity.map((entry: { name: string }) => entry.name)).toEqual(questions.map((item) => item.question));
});

test("an unknown address shows the 404 with its way home", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("dropped");
  await expect(page.getByRole("link", { name: /Back to home/ })).toBeVisible();
});
