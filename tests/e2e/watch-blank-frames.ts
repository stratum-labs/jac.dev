import type { Page } from "@playwright/test";

/**
 * Watches the largest canvas on the page for frames painted blank. A probe
 * observer, made after the stage's own, samples the canvas each time it
 * resizes: the moment the browser would paint it. A stage that lets a
 * resize clear its drawing buffer without redrawing shows up as a sample
 * with nothing lit. Returns a reader for the samples' lit pixel counts.
 */
export async function watchBlankFrames(page: Page): Promise<() => Promise<number[]>> {
  await page.evaluate(() => {
    const canvas = [...document.querySelectorAll("canvas")].sort((a, b) => b.clientWidth - a.clientWidth)[0];
    const probe = document.createElement("canvas");
    probe.width = probe.height = 64;
    const context = probe.getContext("2d", { willReadFrequently: true })!;
    const samples: number[] = [];
    Object.assign(window, { __blankSamples: samples });
    new ResizeObserver(() => {
      context.clearRect(0, 0, 64, 64);
      context.drawImage(canvas, 0, 0, 64, 64);
      const pixels = context.getImageData(0, 0, 64, 64).data;
      let lit = 0;
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 8) lit++;
      samples.push(lit);
    }).observe(canvas);
  });
  return () => page.evaluate(() => (window as unknown as { __blankSamples: number[] }).__blankSamples);
}
