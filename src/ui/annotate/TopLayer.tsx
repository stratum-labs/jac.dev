"use client";

import { type ReactNode, type RefObject, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import * as stylex from "@stylexjs/stylex";

import { layer } from "@/ui/tokens/layer.stylex";

type TopLayerProps = {
  /** The element to lie over: the layer takes its place and size on the page. */
  over: RefObject<HTMLElement | null>;
  children: ReactNode;
};

type Place = { top: number; left: number; width: number; height: number; host: HTMLElement };

/**
 * Lays `children` over an element and above the page's content, whatever
 * stacking the element is caught in (though under the sticky header, as
 * anything scrolled beneath it is), letting the pointer through.
 * Rendered at the end of the element's `<main>` (so assistive tech finds
 * it inside a landmark), or of the document, following the element's place
 * as the page lays out and resizes. `<main>` is never positioned, so the
 * layer places itself against the document either way.
 */
export function TopLayer({ over, children }: TopLayerProps) {
  const [place, setPlace] = useState<Place>();
  useEffect(() => {
    const element = over.current;
    if (!element) return;
    const host = element.closest<HTMLElement>("main") ?? document.body;
    const measure = () => {
      const box = element.getBoundingClientRect();
      setPlace({ top: box.top + window.scrollY, left: box.left + window.scrollX, width: box.width, height: box.height, host });
    };
    measure();
    // The element moving without resizing moves the page's height or the window's size.
    const sizing = new ResizeObserver(measure);
    sizing.observe(element);
    sizing.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      sizing.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [over]);
  if (!place) return null;
  return createPortal(
    <div data-top-layer {...stylex.props(styles.root, styles.at(place.top, place.left, place.width, place.height))}>
      {children}
    </div>,
    place.host,
  );
}

const styles = stylex.create({
  // A size container, so a FollowingPin can place itself by shares of it in a transform.
  root: { position: "absolute", zIndex: layer.annotation, pointerEvents: "none", containerType: "size" },
  at: (top: number, left: number, width: number, height: number) => ({ top, left, width, height }),
});
