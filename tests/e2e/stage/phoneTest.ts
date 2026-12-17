import { test } from "@playwright/test";

/** How many times slower than this machine the phone's main thread runs. */
const CPU_SLOWDOWN = 4;

/**
 * `test` on a phone: an iPhone-sized touch screen at three pixels per point,
 * its main thread slowed `CPU_SLOWDOWN` times. Chrome slows only the page's
 * own thread, not its GPU process, so a driver's shader compile runs at this
 * machine's speed.
 */
export const phoneTest = test.extend({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  page: async ({ page }, hand) => {
    const devtools = await page.context().newCDPSession(page);
    await devtools.send("Emulation.setCPUThrottlingRate", { rate: CPU_SLOWDOWN });
    await hand(page);
  },
});
