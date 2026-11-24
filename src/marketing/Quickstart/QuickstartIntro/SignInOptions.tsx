import { styles } from "@/marketing/Quickstart/QuickstartIntro/SignInOptions.styles";
import { quickstartCopy } from "@/marketing/Quickstart/quickstartCopy";
import { routes } from "@/site/routes";
import { GithubMark } from "@/ui/icons/GithubMark";
import { GoogleMark } from "@/ui/icons/GoogleMark";
import { Box } from "@/ui/primitives/Box/Box";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

const afterSignIn = encodeURIComponent(routes.apiKeys);

/** Provider buttons that sign in and land on the API keys page. */
export function SignInOptions() {
  return (
    <Stack gap="sm">
      <Box xstyle={styles.providers}>
        <Button href={`${routes.login}?provider=github&next=${afterSignIn}`} block>
          <GithubMark />
          {quickstartCopy.key.github}
        </Button>
        <Button href={`${routes.login}?provider=google&next=${afterSignIn}`} variant="secondary" block>
          <GoogleMark />
          {quickstartCopy.key.google}
        </Button>
      </Box>
      <Text size="xs" tone="subtle" align="center" paddingTop="xxs">
        {quickstartCopy.key.emailPrompt}{" "}
        <TextLink href={`${routes.login}?next=${afterSignIn}`} tone="underlined">
          {quickstartCopy.key.emailLink}
        </TextLink>
      </Text>
    </Stack>
  );
}
