import type { SdkLanguage } from "@/docs/markdown/parseDocsMarkdown";
import { type QuickstartStep, quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { product } from "@/site/product";

const { typescriptImport } = product.packages;

/** What the quick start's run step uses, which on the home page come from the define step above it. */
const imports: Readonly<Record<SdkLanguage, string>> = {
  python: `
import asyncio
import os

from openai import OpenAI
from jac import Run
`,
  typescript: `
import OpenAI from "openai";
import { Run } from "${typescriptImport}";
`,
};

/**
 * The quick start's run step with its imports, for Runs: the same code as the
 * home page, so the two never drift, standing on its own once the agent is defined.
 */
export const startRun: Readonly<Record<SdkLanguage, string>> = {
  python: `${imports.python.trim()}\n\n${runStep().code.python.trim()}`,
  typescript: `${imports.typescript.trim()}\n\n${runStep().code.typescript.trim()}`,
};

function runStep(): QuickstartStep {
  const step = quickstartSteps.find(({ id }) => id === "run");
  if (step === undefined) throw new Error("The quick start has no run step.");
  return step;
}
