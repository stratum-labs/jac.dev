import type { CodeLanguage } from "@/ui/code/highlight/tokenize";

/** A language JAC ships an SDK in. */
export type SdkLanguage = "python" | "typescript";

/**
 * The languages JAC ships an SDK in, in the order every code tab shows them,
 * on the home page and in the docs: each with its tab's label and the
 * language its code is highlighted as. TypeScript is a preview of the
 * planned package.
 */
export const sdkLanguages: ReadonlyArray<{ id: SdkLanguage; label: string; lang: CodeLanguage; preview?: true }> = [
  { id: "python", label: "Python", lang: "python" },
  { id: "typescript", label: "TypeScript", lang: "typescript", preview: true },
];
