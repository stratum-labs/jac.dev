import * as stylex from "@stylexjs/stylex";

import { HeroActions } from "@/marketing/hero/hero-actions";
import { HeroAgentsFigure } from "@/marketing/hero/agents/hero-agents-figure";
import { heroCopy } from "@/marketing/hero/hero-copy";
import { FigureSection } from "@/ui/primitives/figure-section/figure-section";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } from "@/ui/tokens/typography.stylex";

/**
 * Headline and actions on the left; to the right, three 3D jacks dropped onto
 * the floor beside a ball, each jack an agent: hover one and its job plays
 * out on its name tag, from a user's message to its outcome, a pool of light
 * swelling under it as it works.
 */
export function Hero() {
  const { before, accent, after } = heroCopy.headline;
  return (
    <FigureSection figure={<HeroAgentsFigure />}>
      <Stack gap="xl" align="start">
        <h1 {...stylex.props(styles.title)}>
          {before}
          <span {...stylex.props(styles.accent)}>{accent}</span>
          {after}
        </h1>
        <Text size="lg" tone="muted" xstyle={[styles.lead, styles.reachable]}>
          {heroCopy.lead}
        </Text>
        <HeroActions />
      </Stack>
    </FigureSection>
  );
}

const styles = stylex.create({
  title: {
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.display,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.tight,
    lineHeight: lineHeight.tight,
    maxWidth: "12ch",
    pointerEvents: "auto",
  },
  accent: { color: color.accent },
  lead: { maxWidth: "44ch" },
  // Takes the pointer itself: the copy column around it lets it through to the figure.
  reachable: { pointerEvents: "auto" },
});
