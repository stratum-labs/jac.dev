"use client";

import { type ReactNode, useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Check, Copy } from "lucide-react";

import { styles } from "@/ui/code/CopyButton.styles";

const RESET_MS = 1600;

type CopyButtonProps = {
  text: string;
  /** What it copies, read out; the visible words when there are none. */
  label?: string;
  /** Words shown beside the icon, as for "Copy for LLM"; leave out for an icon alone. */
  children?: ReactNode;
};

/** Copies `text` and confirms with a check for a moment. */
export function CopyButton({ text, label = "Copy code", children }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(text.trim());
    setCopied(true);
  };

  return (
    <button
      type="button"
      aria-label={children ? undefined : copied ? "Copied" : label}
      onClick={copy}
      {...stylex.props(styles.root, children !== undefined && styles.labelled)}
    >
      {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      {children}
    </button>
  );
}
