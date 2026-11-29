import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

/**
 * Semantic roles, not a palette. Components read `color.ink`, never a raw value.
 * Light: white page, warm light-grey cards, black and grey type, a sage green
 * accent used sparingly (badges, highlights). Dark: the same roles in black and grey.
 */
export const color = stylex.defineVars({
  canvas: { default: "oklch(100% 0 0)", [DARK]: "oklch(14.5% 0.003 85)" },
  surface: { default: "oklch(97.4% 0.004 85)", [DARK]: "oklch(18.5% 0.004 85)" },
  surfaceRaised: { default: "oklch(94.4% 0.005 85)", [DARK]: "oklch(23% 0.005 85)" },

  ink: { default: "oklch(19% 0.005 85)", [DARK]: "oklch(95% 0.004 85)" },
  inkMuted: { default: "oklch(47% 0.005 85)", [DARK]: "oklch(74% 0.004 85)" },
  inkSubtle: { default: "oklch(51.5% 0.004 85)", [DARK]: "oklch(63% 0.004 85)" },

  line: { default: "oklch(92% 0.004 85)", [DARK]: "oklch(25% 0.004 85)" },
  lineStrong: { default: "oklch(86% 0.005 85)", [DARK]: "oklch(34% 0.005 85)" },

  /** Sage green (#5D8265), for small moments of emphasis. */
  accent: { default: "oklch(57% 0.061 150.8)", [DARK]: "oklch(72% 0.07 150.8)" },
  accentInk: { default: "oklch(100% 0 0)", [DARK]: "oklch(15% 0.01 150.8)" },
  accentSoft: { default: "oklch(94.5% 0.022 150.8)", [DARK]: "oklch(27% 0.035 150.8)" },
  /** A brighter, slightly yellower sage for highlights in graphics: light catching the accent. */
  accentGlow: { default: "oklch(66% 0.11 142)", [DARK]: "oklch(87% 0.13 138)" },
  /** A muted red for what's taken away: a removed line in a diff, a failed step. */
  negative: { default: "oklch(55% 0.13 25)", [DARK]: "oklch(72% 0.12 25)" },
  negativeSoft: { default: "oklch(95.5% 0.025 25)", [DARK]: "oklch(28% 0.045 25)" },
  /** A warm ochre for what needs care: a warning's icon, on its wash, a cream barely warmer than the surface. */
  caution: { default: "oklch(50% 0.08 78)", [DARK]: "oklch(80% 0.09 85)" },
  cautionSoft: { default: "oklch(97.2% 0.012 88)", [DARK]: "oklch(21% 0.012 85)" },

  /** Supporting greys for graphics: a mid grey and a deep near-black. */
  accentCool: { default: "oklch(72% 0.004 85)", [DARK]: "oklch(46% 0.004 85)" },
  accentDeep: { default: "oklch(32% 0.005 85)", [DARK]: "oklch(82% 0.004 85)" },

  /** Solid 3D figures: black lacquer on either page, shaped by their highlights. */
  figure: { default: "oklch(19% 0.005 85)" },
  /** Sage for a lit 3D figure: a shade under the accent, since highlights brighten it. */
  figureAccent: { default: "oklch(52% 0.061 150.8)", [DARK]: "oklch(62% 0.068 150.8)" },
  /**
   * The floor a 3D scene stands on. Light: the page itself, which already reads
   * as a lit floor. Dark: a matte surface the scene's light falls on, showing a
   * little brighter than the page under the scene, so shadows have somewhere to fall.
   */
  figureFloor: { default: "oklch(100% 0 0)", [DARK]: "oklch(54% 0.005 85)" },

  /**
   * Printed stickers. Light: white paper and dark print. Dark: dark paper with
   * light print and a thin light rim at the cut, so the edge reads as a cut-out,
   * not a glow.
   */
  stickerPaper: { default: "oklch(100% 0 0)", [DARK]: "oklch(21% 0.004 85)" },
  stickerRim: { default: "oklch(100% 0 0)", [DARK]: "oklch(90% 0.004 85)" },
  stickerInk: { default: "oklch(19% 0.005 85)", [DARK]: "oklch(95% 0.004 85)" },
  stickerInkMuted: { default: "oklch(52% 0.005 85)", [DARK]: "oklch(70% 0.004 85)" },
  stickerShadow: { default: "oklch(19% 0.005 85 / 0.22)", [DARK]: "oklch(0% 0 0 / 0.55)" },

  /** Solid fill that contrasts with the canvas: primary buttons. */
  inverse: { default: "oklch(21% 0.005 85)", [DARK]: "oklch(94% 0.004 85)" },
  inverseInk: { default: "oklch(100% 0 0)", [DARK]: "oklch(15% 0.003 85)" },

  /** A panel over the page, as a command palette is: plain white on a light page; on a dark one, frosted, a little of what's behind showing through its blur. */
  glass: { default: "oklch(100% 0 0)", [DARK]: "oklch(17% 0.004 85 / 0.78)" },

  focus: { default: "oklch(57% 0.061 150.8)", [DARK]: "oklch(72% 0.07 150.8)" },
});
