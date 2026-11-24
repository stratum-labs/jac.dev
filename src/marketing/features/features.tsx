import * as stylex from "@stylexjs/stylex";

import { ToolBridge } from "@/marketing/features/bridge/tool-bridge";
import { featureCopy } from "@/marketing/features/feature-copy";
import { FeatureGrid } from "@/marketing/features/feature-grid";
import { ResearchChatViz } from "@/marketing/features/events/research-chat-viz";
import { UsageAdminViz } from "@/marketing/features/usage/usage-admin-viz";
import { ToolCallsConsole } from "@/marketing/features/hosted-tools/tool-calls-console";
import { anchors } from "@/site/anchors";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { space } from "@/ui/tokens/space.stylex";

/**
 * Each capability as the app you'd see it in: your app's chat, the cloud
 * console beside your editor, the console's tool calls, and your admin's usage.
 */
const visuals = {
  events: <ResearchChatViz />,
  bridge: <ToolBridge />,
  hosted: <ToolCallsConsole />,
  cost: <UsageAdminViz />,
};

/** Four capabilities, each with a live visual, under a large centred heading. */
export function Features() {
  return (
    <Section id={anchors.features} aria-labelledby="features-title" innerStyle={styles.inner}>
      <Reveal>
        <SectionHeading
          align="center"
          size="display"
          title={
            <span id="features-title" {...stylex.props(styles.title)}>
              {featureCopy.title}
            </span>
          }
          lead={featureCopy.lead}
        />
      </Reveal>
      <FeatureGrid visuals={visuals} />
    </Section>
  );
}

const styles = stylex.create({
  inner: { display: "flex", flexDirection: "column", gap: space.xxl },
  // Narrower than the title, in its own size, so it breaks into even lines.
  title: { display: "block", maxWidth: "11em", textWrap: "balance" },
});
