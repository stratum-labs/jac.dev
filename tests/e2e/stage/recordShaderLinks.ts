import type { Page } from "@playwright/test";

/** A shader program linked: when, in milliseconds from navigation, and the accessible label of the canvas it was linked for. */
export type ShaderLink = { at: number; canvas: string };

/**
 * Starts recording every WebGL shader program the page links, from its first
 * script on, and returns a reader for those so far. Linking is where a
 * program compiles, blocking the thread that asks: one linked after a stage
 * first draws compiled while it moved. Call before navigating.
 */
export async function recordShaderLinks(page: Page): Promise<() => Promise<ShaderLink[]>> {
  await page.addInitScript(() => {
    const links: { at: number; canvas: string }[] = [];
    Object.assign(window, { __shaderLinks: links });
    for (const context of [WebGLRenderingContext, WebGL2RenderingContext]) {
      const link = context.prototype.linkProgram;
      context.prototype.linkProgram = function (this: WebGLRenderingContext, program: WebGLProgram) {
        const canvas = this.canvas instanceof HTMLCanvasElement ? (this.canvas.getAttribute("aria-label") ?? "") : "";
        links.push({ at: performance.now(), canvas });
        return link.call(this, program);
      };
    }
  });
  return () => page.evaluate(() => (window as unknown as { __shaderLinks: { at: number; canvas: string }[] }).__shaderLinks);
}
