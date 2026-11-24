import type { Language } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";

/** One way to install JAC: the package manager, and the commands to run. */
export type InstallOption = { id: string; label: string; code: string };

/** How to install JAC and set its key, per language, a tab per package manager. */
export const installCommands: Record<Language, ReadonlyArray<InstallOption>> = {
  python: [
    { id: "uv", label: "uv", code: 'uv add jac\nexport JAC_API_KEY="jac_..."' },
    {
      id: "pip",
      label: "pip",
      code: 'pip install jac\nexport JAC_API_KEY="jac_..."',
    },
  ],
  typescript: [
    { id: "bun", label: "bun", code: 'bun add jac\nexport JAC_API_KEY="jac_..."' },
    {
      id: "npm",
      label: "npm",
      code: 'npm install jac\nexport JAC_API_KEY="jac_..."',
    },
  ],
};
