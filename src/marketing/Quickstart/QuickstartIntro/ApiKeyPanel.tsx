import { KeyRound } from "lucide-react";

import { getSession } from "@/account/getSession";
import { SignInOptions } from "@/marketing/Quickstart/QuickstartIntro/SignInOptions";
import { quickstartCopy } from "@/marketing/Quickstart/quickstartCopy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** Get a key if signed in; sign in right here if not. */
export async function ApiKeyPanel() {
  const session = await getSession();
  return (
    <Stack gap="lg" padding="lg" radius="xl" border="line" fill="canvas">
      <Stack direction="row" gap="sm" align="center">
        <Tile size={36} radius="md" fill="accentSoft">
          <KeyRound size={16} aria-hidden />
        </Tile>
        <Text size="md" weight="medium">
          {session ? quickstartCopy.key.signedIn : quickstartCopy.key.signedOut}
        </Text>
      </Stack>
      {session ? <Button href={routes.apiKeys}>{quickstartCopy.key.create}</Button> : <SignInOptions />}
    </Stack>
  );
}
