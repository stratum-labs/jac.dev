import * as stylex from "@stylexjs/stylex";
import { KeyRound } from "lucide-react";

import { getSession } from "@/account/get-session";
import { quickstartCopy } from "@/marketing/quickstart/quickstart-copy";
import { SignInOptions } from "@/marketing/quickstart/sign-in-options";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/button/button";
import { Stack } from "@/ui/primitives/stack/stack";
import { Surface } from "@/ui/primitives/surface/surface";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** Get a key if signed in; sign in right here if not. */
export async function ApiKeyPanel() {
  const session = await getSession();
  return (
    <Surface padding="lg" tone="canvas">
      <Stack gap="lg">
        <Stack direction="row" gap="sm" align="center">
          <span {...stylex.props(styles.icon)}>
            <KeyRound size={16} aria-hidden />
          </span>
          <Text weight="medium">{session ? quickstartCopy.key.signedIn : quickstartCopy.key.signedOut}</Text>
        </Stack>
        {session ? (
          <Button href={routes.apiKeys}>{quickstartCopy.key.create}</Button>
        ) : (
          <SignInOptions />
        )}
      </Stack>
    </Surface>
  );
}

const styles = stylex.create({
  icon: {
    display: "grid",
    placeItems: "center",
    width: 36,
    height: 36,
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: color.accentSoft,
    color: color.accent,
  },
});
