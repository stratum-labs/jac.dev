import type { CodeSample, SdkLanguage } from "@/docs/markdown/parseDocsMarkdown";

/** A sample written once per SDK language, as the code group's samples: Python, then TypeScript, each following the reader's pick. */
export function sdkSamples(code: Readonly<Record<SdkLanguage, string>>): CodeSample[] {
  return [
    { lang: "python", label: "Python", code: code.python, sdkLanguage: "python" },
    { lang: "typescript", label: "TypeScript", code: code.typescript, sdkLanguage: "typescript" },
  ];
}
