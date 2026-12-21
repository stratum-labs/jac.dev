import { navCopy } from "@/site/Header/navCopy";
import { routes } from "@/site/routes";
import { Box } from "@/ui/primitives/Box/Box";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Log in and sign up as two buttons side by side, filling a menu's width: where the header puts them on a page with a menu, on a phone. */
export function AccountButtons() {
  return (
    <Stack direction="row" gap="xs">
      <Box grow>
        <Button href={routes.login} variant="secondary" block>
          {navCopy.login}
        </Button>
      </Box>
      <Box grow>
        <Button href={routes.signup} block>
          {navCopy.signup}
        </Button>
      </Box>
    </Stack>
  );
}
