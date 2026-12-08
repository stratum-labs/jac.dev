import * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Features/Features.styles";
import { FeatureGrid } from "@/marketing/Features/FeatureGrid";
import { featureCopy } from "@/marketing/Features/featureCopy";
import { ToolBridge } from "@/marketing/Features/bridge/ToolBridge";
import { ResearchChatViz } from "@/marketing/Features/events/ResearchChatViz";
import { ToolCallsConsole } from "@/marketing/Features/hostedTools/ToolCallsConsole";
import { UsageAdminViz } from "@/marketing/Features/usage/UsageAdminViz";
import { anchors } from "@/marketing/anchors";
import { Reveal } from "@/ui/motion/Reveal";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";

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
