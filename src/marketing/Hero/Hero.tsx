import { AgentsFigure } from "@/marketing/Hero/AgentsFigure/AgentsFigure";
import { HeroActions } from "@/marketing/Hero/HeroActions";
import { heroCopy } from "@/marketing/Hero/heroCopy";
import { FigureSection } from "@/ui/primitives/FigureSection/FigureSection";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/**
 * Headline and actions on the left; to the right, three 3D jacks dropped onto
 * the floor beside a ball, each jack an agent: hover one and its job plays
 * out on its name tag, from a user's message to its outcome, a pool of light
 * swelling under it as it works. The copy takes the pointer from the figure.
 */
export function Hero() {
  const { before, accent, after } = heroCopy.headline;
  return (
    <FigureSection figure={<AgentsFigure />}>
      <Stack gap="xl" align="start">
        <Stack gap="lg" align="start">
          <Heading level={1} size="hero" maxWidth="12ch" pointer="auto">
            {before}
            <Text as="span" tone="accent">
              {accent}
            </Text>
            {after}
          </Heading>
          <Text size="lg" tone="muted" maxWidth="44ch" pointer="auto">
            {heroCopy.lead}
          </Text>
        </Stack>
        <HeroActions />
      </Stack>
    </FigureSection>
  );
}
