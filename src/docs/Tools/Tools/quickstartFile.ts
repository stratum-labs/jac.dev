import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { type SdkLanguage, sdkLanguages } from "@/site/sdkLanguages";

/** Between two steps, in each language: PEP 8 keeps two blank lines before a top-level function. */
const stepGap: Readonly<Record<SdkLanguage, string>> = { python: "\n\n\n", typescript: "\n\n" };

/** The quick start's steps as one file to paste and run, per SDK language: the first step holds every import, so they join in order. */
export const quickstartFile: Readonly<Record<SdkLanguage, string>> = Object.fromEntries(
  sdkLanguages.map(({ id }) => [id, quickstartSteps.map((step) => step.code[id].trim()).join(stepGap[id])]),
) as Record<SdkLanguage, string>;
