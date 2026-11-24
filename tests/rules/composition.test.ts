import { expect, test } from "bun:test";
import ts from "typescript";

import { sourceFiles } from "./source-files";

const MAX_DEPTH = 2;
const MAX_ELEMENTS = 6;
/** Elements that are the content itself, not layout: never worth naming. */
const leaves = new Set(["svg", "path", "circle", "ellipse", "rect", "line", "polygon", "polyline", "g", "defs", "stop", "linearGradient", "radialGradient", "mask", "clipPath", "use", "filter", "script", "canvas", "code", "pre", "br", "strong", "em", "b", "i"]);
/** Every component but the brand marks in ui/icons/, which are artwork, drawn as given. */
const components = sourceFiles.filter(({ path }) => path.endsWith(".tsx") && path.startsWith("src/") && !path.startsWith("src/ui/icons/"));

const tagName = (node: ts.JsxElement | ts.JsxSelfClosingElement) => (ts.isJsxElement(node) ? node.openingElement.tagName : node.tagName).getText();
/** A plain HTML element: a lowercase tag with no namespace, such as `div`, not `m.div` or `Text`. */
const isRaw = (tag: string) => /^[a-z][a-z0-9]*$/.test(tag) && !leaves.has(tag);

function walkJsx(node: ts.Node, visit: (node: ts.Node, rawDepth: number) => void, rawDepth = 0) {
  let depth = rawDepth;
  if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) depth = isRaw(tagName(node)) ? rawDepth + 1 : 0;
  visit(node, depth);
  ts.forEachChild(node, (child) => walkJsx(child, visit, depth));
}

test(`components nest bare elements at most ${MAX_DEPTH} deep and use at most ${MAX_ELEMENTS}: a group that draws one thing is its own component`, () => {
  const offenders = components.flatMap(({ path, ast }) => {
    let count = 0;
    let deepest = 0;
    walkJsx(ast, (node, depth) => {
      if ((ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) && isRaw(tagName(node))) count++;
      deepest = Math.max(deepest, depth);
    });
    return deepest > MAX_DEPTH || count > MAX_ELEMENTS ? [`${path}: ${count} bare elements, nested ${deepest} deep`] : [];
  });
  expect(offenders).toEqual([]);
});

test("components hardcode no copy: words live in a .ts file beside them", () => {
  const offenders = components.flatMap(({ path, ast }) => {
    const found: string[] = [];
    walkJsx(ast, (node) => {
      if (!ts.isJsxText(node)) return;
      const words = node.text.trim().split(/\s+/).filter((word) => /[A-Za-z]{2}/.test(word));
      if (words.length >= 3) found.push(`${path}: "${node.text.trim()}"`);
    });
    return found;
  });
  expect(offenders).toEqual([]);
});

test("components style only through StyleX: no className or style props", () => {
  // The root layout sets next/font's CSS variables on <html>, the one place a class name is the API.
  const offenders = components
    .filter(({ path }) => path !== "src/app/layout.tsx")
    .flatMap(({ path, ast }) => {
      const found: string[] = [];
      walkJsx(ast, (node) => {
        if (ts.isJsxAttribute(node) && ["className", "style"].includes(node.name.getText())) found.push(`${path}: ${node.name.getText()}=`);
      });
      return found;
    });
  expect(offenders).toEqual([]);
});

test("components hold no raw colours: every colour is a token", () => {
  const offenders = components.flatMap(({ path, text }) => [...text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((match) => `${path}: ${match[0]}`));
  expect(offenders).toEqual([]);
});
