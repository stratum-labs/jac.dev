import type { Page } from "@playwright/test";

/** Whether WebGL runs on a software renderer (no GPU, as on most CI machines), where frame timings mean nothing. */
export async function softwareRenderer(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl2");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    return !gl || /swiftshader|llvmpipe|software/i.test(renderer);
  });
}
