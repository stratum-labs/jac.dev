import * as stylex from "@stylexjs/stylex";

import { modelTint } from "@/marketing/model-brands/model-tint";
import { modelMarks } from "@/marketing/model-brands/model-marks";
import type { ModelProvider } from "@/sdk/model-providers";
import { radius } from "@/ui/tokens/radius.stylex";

const markSizes = { sm: 11, md: 14 } as const;

/** An agent's picture: the mark of the model it runs on, on a tile tinted in that model's colour. */
export function AgentAvatar({
  model,
  size = "md",
}: {
  model: ModelProvider["id"];
  size?: keyof typeof sizeStyles;
}) {
  const Mark = modelMarks[model];
  return (
    <span
      aria-hidden
      {...stylex.props(
        styles.root,
        sizeStyles[size],
        styles.tint(modelTint(model, 0.16)),
      )}
    >
      <Mark size={markSizes[size]} />
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
  },
  tint: (backgroundColor: string) => ({ backgroundColor }),
});

const sizeStyles = stylex.create({
  sm: { width: 18, height: 18, borderRadius: radius.sm },
  md: { width: 24, height: 24, borderRadius: radius.md },
});
