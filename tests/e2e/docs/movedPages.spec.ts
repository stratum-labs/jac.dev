import { expect, test } from "@playwright/test";

import { movedPages } from "@/docs/catalog/movedPages";

for (const [from, to] of Object.entries(movedPages)) {
  test(`/docs/${from}, as a page and as Markdown, redirects for good to /docs/${to}`, async ({ request }) => {
    for (const [old, now] of [[`/docs/${from}`, `/docs/${to}`], [`/docs/${from}.md`, `/docs/${to}.md`]]) {
      const response = await request.get(old, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(now);
      expect((await request.get(now)).status()).toBe(200);
    }
  });
}
