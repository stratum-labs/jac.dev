import type { Page } from "@playwright/test";

/**
 * How many pixels of the largest canvas show anything, sampled at 64 by 64.
 * Read in an animation frame queued after the stage's own, so it sees the
 * frame just drawn rather than a buffer the browser has already cleared.
 */
export async function litPixels(page: Page): Promise<number> {
  return page.evaluate(
    () =>
      new Promise<number>((resolve) =>
        requestAnimationFrame(() => {
          const canvas = [...document.querySelectorAll("canvas")].sort((a, b) => b.clientWidth - a.clientWidth)[0];
          const probe = document.createElement("canvas");
          probe.width = probe.height = 64;
          const context = probe.getContext("2d", { willReadFrequently: true })!;
          context.drawImage(canvas, 0, 0, 64, 64);
          const pixels = context.getImageData(0, 0, 64, 64).data;
          let lit = 0;
          for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 8) lit++;
          resolve(lit);
        }),
      ),
  );
}
