"use client";

import { type ReactNode, type Ref, useEffectEvent, useImperativeHandle, useLayoutEffect, useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/annotate/FollowingPin.styles";

/** A point as shares of the layer a pin lies on: across from its left edge, down from its top. */
type SharePoint = { x: number; y: number };

type FollowingPinProps = {
  /** Calls a listener each time what the pin follows may have moved; returns the function that stops it. */
  subscribe: (listener: () => void) => () => void;
  /** Where the pin is now: read on each move, and on each render. */
  place: () => SharePoint;
  /** Which part of `children` sits on the point. */
  align?: keyof typeof styles.align;
  children: ReactNode;
  /** The placed box, for measuring what was placed. */
  ref?: Ref<HTMLDivElement>;
  xstyle?: stylex.StyleXStyles;
};

/** Movement smaller than this share of the layer is not worth a style write. */
const STILL = 0.0005;

/**
 * Places `children` at a point that moves, such as a piece on a stage, in a
 * `TopLayer`. It moves itself as `subscribe` tells it to, writing its own
 * transform rather than rendering, so following something that moves every
 * frame costs React nothing.
 */
export function FollowingPin({ subscribe, place, align = "center", children, ref, xstyle }: FollowingPinProps) {
  const element = useRef<HTMLDivElement>(null);
  const written = useRef<SharePoint>(undefined);
  useImperativeHandle(ref, () => element.current as HTMLDivElement, []);
  const follow = useEffectEvent(() => {
    const pin = element.current;
    if (!pin) return;
    const next = place();
    const last = written.current;
    if (last && Math.abs(next.x - last.x) < STILL && Math.abs(next.y - last.y) < STILL) return;
    written.current = next;
    // Written to the element itself, not rendered: by the layer's container units, since a transform's percentages are of the pin.
    pin.style.translate = `${next.x * 100}cqw ${next.y * 100}cqh`;
  });
  // Before the first paint, and after every render, since `place` may now say otherwise.
  useLayoutEffect(() => follow());
  useLayoutEffect(() => subscribe(() => follow()), [subscribe]);
  return (
    <div ref={element} {...stylex.props(styles.base.root, styles.align[align], xstyle)}>
      {children}
    </div>
  );
}
