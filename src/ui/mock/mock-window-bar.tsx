import * as stylex from "@stylexjs/stylex";

import { MockTrafficLights } from "@/ui/mock/mock-traffic-lights";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A window's title bar: its traffic lights, and its address (a URL or a file name) in a pill. */
export function MockWindowBar({ address, tone = "canvas" }: { address: string; tone?: keyof typeof toneStyles }) {
  return (
    <div aria-hidden {...stylex.props(styles.root, toneStyles[tone])}>
      <MockTrafficLights tone={tone} />
      <span {...stylex.props(styles.address, addressStyles[tone])}>{address}</span>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    height: 36,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
  },
  address: {
    paddingInline: space.sm,
    paddingBlock: 2,
    borderRadius: radius.pill,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
  },
});

const toneStyles = stylex.create({
  canvas: { borderBottomColor: color.line },
  inverse: { borderBottomColor: color.accentDeep },
});

const addressStyles = stylex.create({
  canvas: { backgroundColor: color.surface, color: color.inkSubtle },
  inverse: { backgroundColor: "transparent", color: color.accentCool },
});
