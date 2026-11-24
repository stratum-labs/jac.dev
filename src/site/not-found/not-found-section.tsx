import * as stylex from "@stylexjs/stylex";
import { ArrowRight } from "lucide-react";

import { routes } from "@/site/routes";
import { DroppedBallFigure } from "@/site/not-found/dropped-ball-figure";
import { notFoundCopy } from "@/site/not-found/not-found-copy";
import { Button } from "@/ui/primitives/button/button";
import { Eyebrow } from "@/ui/primitives/eyebrow/eyebrow";
import { FigureSection } from "@/ui/primitives/figure-section/figure-section";
import { Heading } from "@/ui/primitives/heading/heading";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";

/** The 404: what happened and the ways back, beside the jacks and the dropped ball. */
export function NotFoundSection() {
  const { code, title, body, home, docs } = notFoundCopy;
  return (
    <FigureSection figure={<DroppedBallFigure />}>
      <Stack gap="xl" align="start">
        <Stack gap="md" align="start" xstyle={styles.reachable}>
          <Eyebrow tone="accent">{code}</Eyebrow>
          <Heading level={1} size="display" xstyle={styles.title}>
            {title.lead} <span {...stylex.props(styles.accent)}>{title.accent}</span>
          </Heading>
        </Stack>
        <Text size="lg" tone="muted" xstyle={[styles.body, styles.reachable]}>
          {body}
        </Text>
        <Stack direction="row" gap="xs" wrap xstyle={styles.reachable}>
          <Button href={routes.home} trailing={<ArrowRight size={16} aria-hidden />}>
            {home}
          </Button>
          <Button href={routes.docs} variant="secondary">
            {docs}
          </Button>
        </Stack>
      </Stack>
    </FigureSection>
  );
}

const styles = stylex.create({
  title: { maxWidth: "12ch" },
  accent: { color: color.accent },
  body: { maxWidth: "44ch" },
  // Takes the pointer itself: the copy column around it lets it through to the figure.
  reachable: { pointerEvents: "auto" },
});
