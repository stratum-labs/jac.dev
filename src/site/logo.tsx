import { Link } from "@/ui/primitives/link/link";
import * as stylex from "@stylexjs/stylex";

import { sdk } from "@/sdk/sdk";
import { LiveJackMark } from "@/site/mark/live-jack-mark";
import { routes } from "@/site/routes";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

/** The mark, as a small 3D jack, and the wordmark, linking home. */
export function Logo() {
  return (
    <Link href={routes.home} aria-label={`${sdk.name} home`} {...stylex.props(styles.root)}>
      <LiveJackMark height={22} />
      <span {...stylex.props(styles.word)}>{sdk.name}</span>
    </Link>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    color: color.ink,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 4,
  },
  word: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.snug,
  },
});
