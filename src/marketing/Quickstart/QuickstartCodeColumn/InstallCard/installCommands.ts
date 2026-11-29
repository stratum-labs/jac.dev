import type { Language } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { product } from "@/site/product";

const { distribution } = product.packages;

/** How to install JAC and the `openai` client it calls providers with, one command per language. */
export const installCommands: Record<Language, string> = {
  python: `pip install ${distribution} openai`,
  typescript: `bun add ${distribution} openai`,
};
