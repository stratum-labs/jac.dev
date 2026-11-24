/**
 * The connected app's project, as its editor shows it: its name, its files as
 * the tree lists them (folders end in a slash, nested by depth), and the file
 * open, the one the client tool edits. Sample data.
 */
export const appProject = {
  name: "your-app",
  files: [
    { name: "src/", depth: 0 },
    { name: "client.ts", depth: 1 },
    { name: "fetch.ts", depth: 1 },
    { name: "retry.ts", depth: 1 },
    { name: "package.json", depth: 0 },
  ],
  open: "fetch.ts",
} as const;
