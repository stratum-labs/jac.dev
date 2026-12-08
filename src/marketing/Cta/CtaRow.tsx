import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Cta/CtaRow.styles";
import { CtaRowCopy } from "@/marketing/Cta/CtaRowCopy";
import { Link } from "@/ui/primitives/Link/Link";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type CtaRowProps = {
  icon: ReactNode;
  title: ReactNode;
  detail: string;
  /** Makes the whole row a link. Leave it out when `trailing` is itself a control. */
  href?: string;
  trailing?: ReactNode;
};

/** A wide row: icon, title over a detail line, and an action at the end. */
export function CtaRow({ icon, title, detail, href, trailing }: CtaRowProps) {
  const content = (
    <>
      <Stack as="span" align="center" justify="center" width={24} fixed>
        {icon}
      </Stack>
      <CtaRowCopy title={title} detail={detail} />
      {trailing && (
        <Text as="span" tone="muted" fixed xstyle={styles.trailing}>
          {trailing}
        </Text>
      )}
    </>
  );
  return href !== undefined ? (
    <Link href={href} {...stylex.props(styles.row, styles.link)}>
      {content}
    </Link>
  ) : (
    <div {...stylex.props(styles.row)}>{content}</div>
  );
}
