"use client";

import { type ReactNode, useEffect, useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { cssRgb } from "@/ui/graphics/css-rgb";
import { drawSvg } from "@/ui/graphics/prints/draw-svg";
import { resolveToken } from "@/ui/graphics/resolve-token";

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

const rgb = (css: string) => `rgb(${cssRgb(css).map((c) => Math.round(c * 255)).join(" ")})`;

/**
 * Draws SVG artwork onto clear canvases, for textures and shapes: renders it
 * unseen, then draws each piece onto its own square, in the page's colours as
 * they are now.
 */
export function ArtPrints({ art, ink, size = 256, share = 0.86, onReady }: ArtPrintsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  });
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cancelled = false;
    const style = { size, share, ink: rgb(resolveToken(root, ink)) };
    const svgs = [...root.children].map((slot) => slot.querySelector("svg"));
    Promise.all(svgs.map((svg) => (svg ? drawSvg(svg, style) : Promise.resolve(document.createElement("canvas"))))).then((canvases) => {
      if (!cancelled) onReadyRef.current(canvases);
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

const styles = stylex.create({
  unseen: { display: "none" },
});
