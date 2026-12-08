import type { ComponentType } from "react";

import { GithubMark } from "@/ui/icons/GithubMark";
import { PythonMark } from "@/ui/icons/PythonMark";
import { YoutubeMark } from "@/ui/icons/YoutubeMark";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** A site a step or a result came from, for its favicon. */
export type Site = "python" | "github" | "youtube";

const marks: Record<Site, ComponentType<{ size?: number }>> = {
  python: PythonMark,
  github: GithubMark,
  youtube: YoutubeMark,
};

/** Its two sizes: the tile's side, its radius, and the mark's size inside it. */
const sizes = { sm: { tile: 16, radius: "sm", mark: 10 }, md: { tile: 28, radius: "md", mark: 14 } } as const;

/** A site's favicon, the way a browser tab shows it: its mark on a small white tile. */
export function SiteFavicon({ site, size = "sm" }: { site: Site; size?: keyof typeof sizes }) {
  const Mark = marks[site];
  return (
    <Tile aria-hidden inline size={sizes[size].tile} radius={sizes[size].radius} fill="canvas" border="line">
      <Mark size={sizes[size].mark} />
    </Tile>
  );
}
