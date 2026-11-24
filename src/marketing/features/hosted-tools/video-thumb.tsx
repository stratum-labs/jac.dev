import * as stylex from "@stylexjs/stylex";

import { YoutubeMark } from "@/ui/icons/youtube-mark";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A video's thumbnail: the YouTube mark on a dark frame, its length in the corner. */
export function VideoThumb({ duration }: { duration: string }) {
  return (
    <span aria-hidden {...stylex.props(styles.root)}>
      <YoutubeMark size={22} />
      <span {...stylex.props(styles.duration)}>{duration}</span>
    </span>
  );
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: 112,
    aspectRatio: "16 / 9",
    borderRadius: radius.md,
    backgroundColor: color.inverse,
  },
  duration: {
    position: "absolute",
    right: space.xxs,
    bottom: space.xxs,
    paddingInline: space.xxs,
    borderRadius: radius.sm,
    backgroundColor: color.inverse,
    color: color.inverseInk,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
