import { ArrowRight } from "lucide-react";

import { DroppedBallFigure } from "@/site/NotFound/DroppedBallFigure";
import { notFoundCopy } from "@/site/NotFound/notFoundCopy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Eyebrow } from "@/ui/primitives/Eyebrow/Eyebrow";
import { FigureSection } from "@/ui/primitives/FigureSection/FigureSection";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The 404: what happened and the ways back, beside the jacks and the dropped ball. Each part takes the pointer from the figure behind. */
export function NotFound() {
  const { code, title, body, home, docs } = notFoundCopy;
  return (
    <FigureSection figure={<DroppedBallFigure />}>
      <Stack gap="xl" align="start">
        <Stack gap="md" align="start" pointer="auto">
          <Eyebrow tone="accent">{code}</Eyebrow>
          <Heading level={1} size="display" maxWidth="12ch">
            {title.lead}{" "}
            <Text as="span" tone="accent">
              {title.accent}
            </Text>
          </Heading>
        </Stack>
        <Text size="lg" tone="muted" maxWidth="44ch" pointer="auto">
          {body}
        </Text>
        <Stack direction="row" gap="xs" wrap pointer="auto">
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
