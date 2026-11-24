import type { ComponentType } from "react";
import * as stylex from "@stylexjs/stylex";

import { GithubMark } from "@/ui/icons/github-mark";
import { PythonMark } from "@/ui/icons/python-mark";
import { YoutubeMark } from "@/ui/icons/youtube-mark";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** A site a step or a result came from, for its favicon. */
export type Site = "python" | "github" | "youtube";

const marks: Record<Site, ComponentType<{ size?: number }>> = {
  python: PythonMark,
  github: GithubMark,
  youtube: YoutubeMark,
};

/** A site's favicon, the way a browser tab shows it: its mark on a small white tile. */
export function SiteFavicon({
  site,
  size = "sm",
}: {
  site: Site;
  size?: keyof typeof sizeStyles;
}) {
  const Mark = marks[site];
  return (
    <span aria-hidden {...stylex.props(styles.root, sizeStyles[size])}>
      <Mark size={markSizes[size]} />
    </span>
  );
}

const markSizes = { sm: 10, md: 14 } as const;

const styles = stylex.create({
  root: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    verticalAlign: "middle",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    backgroundColor: color.canvas,
    color: color.ink,
  },
});

const sizeStyles = stylex.create({
  sm: { width: 16, height: 16, borderRadius: radius.sm },
  md: { width: 28, height: 28, borderRadius: radius.md },
});
