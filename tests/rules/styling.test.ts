import { expect, test } from "bun:test";

import { exportedValues } from "./exportedValues";
import { moduleImports } from "./moduleImports";
import { sourceFiles } from "./sourceFiles";

const isStyles = (path: string) => path.endsWith(".styles.ts");
/** The component a styles file styles: `Hero.styles.ts` styles `Hero.tsx`. */
const componentOf = (path: string) => path.replace(/\.styles\.ts$/, ".tsx");
const importers = (path: string) => sourceFiles.filter((file) => moduleImports(file).some(({ resolved }) => resolved === path)).map((file) => file.path);

test("outside ui/, a component draws with the primitives' props; a style they don't cover goes in its sibling Name.styles.ts", () => {
  const offenders = sourceFiles
    .filter(({ path }) => path.startsWith("src/") && !path.startsWith("src/ui/") && path.endsWith(".tsx"))
    .filter(({ text }) => /\bstylex\.(create|keyframes)\(/.test(text))
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("a styles file sits beside the one component it styles, exports only `styles`, and only that component imports it", () => {
  const paths = new Set(sourceFiles.map(({ path }) => path));
  const offenders = sourceFiles
    .filter(({ path }) => isStyles(path))
    .flatMap(({ path, ast }) => {
      const component = componentOf(path);
      const problems = [
        !paths.has(component) && `no ${component} beside it`,
        exportedValues(ast).join() !== "styles" && `exports ${exportedValues(ast).join(", ") || "nothing"}, not styles`,
        importers(path).some((importer) => importer !== component) && `imported by ${importers(path).filter((importer) => importer !== component).join(", ")}`,
      ];
      return problems.filter(Boolean).map((problem) => `${path}: ${problem}`);
    });
  expect(offenders).toEqual([]);
});

test("the design system keeps its styles in its components: ui/ has no styles files", () => {
  expect(sourceFiles.filter(({ path }) => path.startsWith("src/ui/") && isStyles(path)).map(({ path }) => path)).toEqual([]);
});
