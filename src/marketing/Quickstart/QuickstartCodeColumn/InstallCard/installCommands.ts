import type { SdkLanguage } from "@/site/sdkLanguages";
import { product } from "@/site/product";

const { distribution } = product.packages;

/** How to install JAC and the `openai` client it calls providers with, one command per language. */
export const installCommands: Record<SdkLanguage, string> = {
  python: `pip install ${distribution} openai`,
  typescript: `bun add ${distribution} openai`,
};
