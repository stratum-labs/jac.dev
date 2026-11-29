import { ArrowRight } from "lucide-react";

import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { Button } from "@/ui/primitives/Button/Button";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";

/** The hero's words: the title in two tones, its second part in the accent, the tabs that pick the code beside them, a line on where to start, and the ways in, a key first. */
export function OverviewHeroCopy() {
  const { before, after, lead, primary, secondary, topics, topicsLabel } = overviewCopy.hero;
  return (
    <Stack gap="lg" align="start">
      <Heading level={1} size="xl">
        {before}
        <Text as="span" tone="accent">
          {after}
        </Text>
      </Heading>
      <TabList label={topicsLabel}>
        {topics.map((topic) => (
          <Tab key={topic.id} value={topic.id}>
            {topic.label}
          </Tab>
        ))}
      </TabList>
      <Text size="lg" tone="muted">
        {lead}
      </Text>
      <Stack direction="row" gap="xs" wrap>
        <Button href={primary.href} trailing={<ArrowRight size={16} aria-hidden />}>
          {primary.label}
        </Button>
        <Button href={secondary.href} variant="secondary" prefetch>
          {secondary.label}
        </Button>
      </Stack>
    </Stack>
  );
}
