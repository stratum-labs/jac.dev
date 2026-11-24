"use client";

import { type ReactNode, useEffect, useEffectEvent, useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { cssToRgb } from "@/ui/graphics/css-to-rgb";
import { resolveToken } from "@/ui/graphics/resolve-token";
import { rgbString } from "@/ui/graphics/rgb-string";

type ArtPrintsProps = {
  /** SVG artwork, one canvas each. A module-level constant: a new array draws them all again. */
  art: ReadonlyArray<ReactNode>;
  /** Colour token that single-colour artwork (`currentColor`) is drawn in. */
  ink: string;
  /** Pixels across each canvas. */
  size?: number;
  /** Share of the canvas's width the artwork fills. */
  share?: number;
  /** Called once, with a canvas per artwork in order, when all are drawn. */
  onReady: (canvases: ReadonlyArray<HTMLCanvasElement>) => void;
};


/**
 * Draws SVG artwork onto clear canvases, for textures and shapes: renders it
 * unseen, then draws each piece onto its own square, in the page's colours as
 * they are now.
 */
export function ArtPrints({ art, ink, size = 256, share = 0.86, onReady }: ArtPrintsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ready = useEffectEvent((canvases: ReadonlyArray<HTMLCanvasElement>) => onReady(canvases));
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cancelled = false;
    const style = { size, share, ink: rgbString(cssToRgb(resolveToken(root, ink))) };
    const svgs = [...root.children].map((slot) => slot.querySelector("svg"));
    Promise.all(svgs.map((svg) => (svg ? drawSvg(svg, style) : Promise.resolve(document.createElement("canvas"))))).then((canvases) => {
      if (!cancelled) ready(canvases);
    });
    return () => {
      cancelled = true;
    };
  }, [art, ink, size, share]);
  return (
    <div ref={rootRef} aria-hidden {...stylex.props(styles.unseen)}>
      {art.map((piece, index) => (
        <span key={index}>{piece}</span>
      ))}
    </div>
  );
}

/** How artwork is drawn: pixels across, the colour `currentColor` takes, and the share of the width the artwork fills. */
type ArtStyle = { size: number; ink: string; share: number };

/** Draws an SVG centred on a clear square canvas, for a texture or a shape to cut. */
async function drawSvg(svg: SVGSVGElement, { size, ink, share }: ArtStyle): Promise<HTMLCanvasElement> {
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

const styles = stylex.create({
  unseen: { display: "none" },
});
