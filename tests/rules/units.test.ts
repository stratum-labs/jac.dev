import { expect, test } from "bun:test";
import ts from "typescript";

import { exportedValues } from "./exportedValues";
import { sourceFiles } from "./sourceFiles";

const MAX_LINES = 300;
const base = (path: string) => path.split("/").pop()!.replace(/\.tsx?$/, "");
const isRoute = (path: string) => path.startsWith("src/app/");
const isTokens = (path: string) => path.endsWith(".stylex.ts");
const isTest = (path: string) => /\.(spec|test)\.ts$/.test(path);
const isScript = (path: string) => /^scripts\/[^/]+\.ts$/.test(path);
const isStyles = (path: string) => path.endsWith(".styles.ts");
/** Files Next.js or StyleX shape for us: route files export what Next asks for; a token file is one per concern; a styles file exports `styles` (styling.test.ts). */
const conventional = (path: string) => isRoute(path) || isTokens(path) || isTest(path) || isStyles(path);

test("every module exports one thing: a component, hook, function, class or data object", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !conventional(path))
    .map(({ path, ast }) => ({ path, exports: exportedValues(ast) }))
    .filter(({ exports }) => exports.length > 1)
    .map(({ path, exports }) => `${path}: ${exports.join(", ")}`);
  expect(offenders).toEqual([]);
});

/** A constant's camelCase name, for its file: `HERO_BALL_INDEX` lives in `heroBallIndex`. */
const camelOf = (constant: string) => constant.toLowerCase().replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());

test("a module is named exactly as its export: PascalCase for a component or class, camelCase otherwise (a factory `createX` lives in `x`, a constant in its camelCase name, a lone type under its own name)", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !conventional(path) && !isScript(path))
    .flatMap(({ path, ast }) => {
      const file = base(path);
      const [name] = exportedValues(ast);
      if (name === "default") return /^[a-z][a-zA-Z0-9]*$/.test(file) ? [] : [`${path}: default export in a file not named in camelCase`];
      if (!name) {
        const types = ast.statements.filter((s) => (ts.isTypeAliasDeclaration(s) || ts.isInterfaceDeclaration(s)) && ts.getModifiers(s)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
        const named = types.length === 1 ? (types[0] as ts.TypeAliasDeclaration).name.text : undefined;
        return (named ? file === named : /^[a-z][a-zA-Z0-9]*$/.test(file)) ? [] : [`${path}: types-only module misnamed`];
      }
      const factory = /^(create|attach)([A-Z]\w*)$/.exec(name);
      const accepted = [name, camelOf(name), factory ? factory[2][0].toLowerCase() + factory[2].slice(1) : ""];
      const allCaps = /^[A-Z][A-Z0-9_]+$/.test(name);
      return (allCaps ? file === camelOf(name) : accepted.includes(file)) ? [] : [`${path}: exports ${name}`];
    });
  expect(offenders).toEqual([]);
});

test("script entry points export nothing", () => {
  const offenders = sourceFiles.filter(({ path, ast }) => isScript(path) && exportedValues(ast).length > 0).map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("names are camelCase or PascalCase: no kebab-case, no snake_case", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !(isRoute(path) && /^(page|layout|not-found|icon|loading|error)$/.test(base(path))))
    .filter(({ path }) => !/^[a-zA-Z][a-zA-Z0-9]*(\.stylex|\.styles|\.spec|\.test)?$/.test(base(path)))
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("a folder named after the component it holds is PascalCase (Hero/Hero.tsx); every other folder is camelCase", () => {
  const folders = new Set(sourceFiles.flatMap(({ path }) => path.split("/").slice(0, -1).map((_, i, segments) => segments.slice(0, i + 1).join("/"))));
  const offenders = [...folders]
    .filter((folder) => !folder.startsWith("src/app"))
    .filter((folder) => {
      const name = folder.split("/").pop()!;
      const holdsItsComponent = sourceFiles.some(({ path }) => path === `${folder}/${name[0].toUpperCase()}${name.slice(1)}.tsx`);
      return holdsItsComponent ? !/^[A-Z]/.test(name) : !/^[a-z][a-zA-Z0-9]*$/.test(name);
    });
  expect(offenders).toEqual([]);
});

test("a module defines one unit: at most one component or class, exported or not; its other functions are that unit's helpers", () => {
  const isComponentOrClass = (statement: ts.Statement) =>
    ts.isClassDeclaration(statement) ||
    (ts.isFunctionDeclaration(statement) && Boolean(statement.name && /^[A-Z]/.test(statement.name.text))) ||
    (ts.isVariableStatement(statement) &&
      statement.declarationList.declarations.some((d) => ts.isIdentifier(d.name) && /^[A-Z][a-z]/.test(d.name.text) && d.initializer !== undefined && (ts.isArrowFunction(d.initializer) || ts.isFunctionExpression(d.initializer))));
  const offenders = sourceFiles
    .filter(({ path }) => !isTest(path))
    .map(({ path, ast }) => ({ path, units: ast.statements.filter(isComponentOrClass).length }))
    .filter(({ units }) => units > 1)
    .map(({ path, units }) => `${path}: ${units} components or classes`);
  expect(offenders).toEqual([]);
});

test(`no module grows past ${MAX_LINES} lines: one that does has taken on a second concern`, () => {
  const offenders = sourceFiles
    .filter(({ text }) => !text.includes("Generated by scripts/"))
    .map(({ path, text }) => ({ path, lines: text.split("\n").length }))
    .filter(({ lines }) => lines > MAX_LINES)
    .map(({ path, lines }) => `${path}: ${lines} lines`);
  expect(offenders).toEqual([]);
});

test("no module is sectioned with divider comments: its sections are modules", () => {
  const offenders = sourceFiles.filter(({ text }) => /^\s*(\/\/|\/\*+|\*)\s*[-=*#]{4,}/m.test(text)).map(({ path }) => path);
  expect(offenders).toEqual([]);
});
