import type { CodeLanguage } from "@/ui/code/tokenize";

export type Language = "python" | "typescript";

/** The quickstart's languages, in the order its tabs show them; TypeScript a preview of the planned package. */
export const languages: ReadonlyArray<{
  id: Language;
  label: string;
  lang: CodeLanguage;
  preview?: boolean;
}> = [
  { id: "python", label: "Python", lang: "python" },
  { id: "typescript", label: "TypeScript", lang: "typescript", preview: true },
];
