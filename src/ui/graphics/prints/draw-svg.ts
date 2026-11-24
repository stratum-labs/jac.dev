/** How artwork is drawn: pixels across, the colour `currentColor` takes, and the share of the width the artwork fills. */
export type ArtStyle = { size: number; ink: string; share: number };

/** Draws an SVG centred on a clear square canvas, for a texture or a shape to cut. */
export async function drawSvg(svg: SVGSVGElement, { size, ink, share }: ArtStyle): Promise<HTMLCanvasElement> {
  const art = Math.round(size * share);
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(art));
  copy.setAttribute("height", String(art));
  copy.style.color = ink;
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.getContext("2d")?.drawImage(image, (size - art) / 2, (size - art) / 2, art, art);
  return canvas;
}
