"use client";

import { type RefObject, useEffect, useState } from "react";

export type Point = { x: number; y: number };

/**
 * Where the element marked `data-target={target}` sits inside `root`, for a
 * mock cursor to travel to: a point `anchor` of the way across and down it.
 * Measured from layout offsets, so it holds inside a picture turned in
 * perspective. `root` must be positioned. Measures again whenever `target`
 * or `moment` changes and whenever `root` resizes.
 */
export function useTargetPoint(
  root: RefObject<HTMLElement | null>,
  target: string | undefined,
  moment: unknown,
  anchor: Point = { x: 0.5, y: 0.6 },
): Point | undefined {
  const [point, setPoint] = useState<Point>();

  useEffect(() => {
    const host = root.current;
    if (!host || !target) return;
    // A ResizeObserver reports once as soon as it starts, so this measures now and on every resize.
    const observer = new ResizeObserver(() => {
      const element = host.querySelector<HTMLElement>(`[data-target="${target}"]`);
      if (!element) return;
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;
      while (node && node !== host) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      if (node !== host) return;
      setPoint({
        x: x + element.offsetWidth * anchor.x,
        y: y + element.offsetHeight * anchor.y,
      });
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, [root, target, moment, anchor.x, anchor.y]);

  return target ? point : undefined;
}
