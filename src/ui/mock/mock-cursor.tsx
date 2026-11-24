"use client";

import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { transition } from "@/ui/motion/transition";
import type { Point } from "@/ui/mock/use-target-point";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

/**
 * A pointer moving about a mock app, as someone using it would: it travels
 * to `at`, presses when `pressed`, and carries a name tag if given one.
 * Hidden while it has nowhere to be. Lay it over a positioned parent.
 */
export function MockCursor({
  at,
  pressed = false,
  label,
}: {
  at?: Point;
  pressed?: boolean;
  label?: string;
}) {
  return (
    <m.div
      aria-hidden
      initial={false}
      animate={{ x: at?.x ?? 0, y: at?.y ?? 0, opacity: at ? 1 : 0 }}
      transition={transition.travel}
      {...stylex.props(styles.root)}
    >
      {pressed && (
        <m.span
          initial={{ scale: 0.3, opacity: 0.5 }}
          animate={{ scale: 1.4, opacity: 0 }}
          transition={transition.enter}
          {...stylex.props(styles.ripple)}
        />
      )}
      <m.svg
        viewBox="0 0 14 20"
        width={14}
        height={20}
        animate={{ scale: pressed ? 0.82 : 1 }}
        transition={transition.spring}
        {...stylex.props(styles.pointer)}
      >
        <path d="M1 1 L1 16 L5 12.5 L7.8 18.6 L10.2 17.6 L7.5 11.6 L12.6 11.6 Z" />
      </m.svg>
      {label && <span {...stylex.props(styles.label)}>{label}</span>}
    </m.div>
  );
}

const styles = stylex.create({
  root: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 3,
    display: "flex",
    alignItems: "flex-start",
    pointerEvents: "none",
  },
  pointer: {
    fill: color.ink,
    stroke: color.canvas,
    strokeWidth: 1.2,
    strokeLinejoin: "round",
    transformOrigin: "0 0",
  },
  ripple: {
    position: "absolute",
    top: -12,
    left: -12,
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: color.accent,
  },
  label: {
    marginTop: 14,
    marginInlineStart: -2,
    paddingInline: space.xs,
    paddingBlock: 2,
    borderRadius: radius.pill,
    backgroundColor: color.inverse,
    color: color.inverseInk,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
  },
});
