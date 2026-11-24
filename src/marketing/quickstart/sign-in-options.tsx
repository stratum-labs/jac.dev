import * as stylex from "@stylexjs/stylex";

import { quickstartCopy } from "@/marketing/quickstart/quickstart-copy";
import { routes } from "@/site/routes";
import { GithubMark } from "@/ui/icons/github-mark";
import { GoogleMark } from "@/ui/icons/google-mark";
import { Button } from "@/ui/primitives/button/button";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

const afterSignIn = encodeURIComponent(routes.apiKeys);

/** Provider buttons that sign in and land on the API keys page. */
export function SignInOptions() {
  return (
    <Stack gap="sm">
      <div {...stylex.props(styles.providers)}>
        <Button href={`${routes.login}?provider=github&next=${afterSignIn}`} xstyle={styles.full}>
          <GithubMark />
          {quickstartCopy.key.github}
        </Button>
        <Button href={`${routes.login}?provider=google&next=${afterSignIn}`} variant="secondary" xstyle={styles.full}>
          <GoogleMark />
          {quickstartCopy.key.google}
        </Button>
      </div>
      <Text size="xs" tone="subtle" xstyle={styles.note}>
        {quickstartCopy.key.emailPrompt}{" "}
        <a href={`${routes.login}?next=${afterSignIn}`} {...stylex.props(styles.link)}>
          {quickstartCopy.key.emailLink}
        </a>
      </Text>
    </Stack>
  );
}

const styles = stylex.create({
  providers: {
    display: "grid",
    gap: space.xs,
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.lg]: "repeat(2, minmax(0, 1fr))" },
  },
  full: { width: "100%" },
  note: { textAlign: "center", paddingTop: 4 },
  link: {
    color: color.ink,
    textDecorationLine: "underline",
    textDecorationColor: color.lineStrong,
    textUnderlineOffset: 3,
  },
});
