# sdk-www

Marketing site for [grit-sdk](../grit-sdk), a lightweight agent SDK that will grow into a managed agent library (same category as the OpenAI Agents SDK or Mastra). It is a library developers import, not an agent product.

Voice: call it a lightweight agent SDK. Don't call it a Python SDK or describe it as a loop.

Next.js 16 App Router on Turbopack, React 19, TypeScript, Bun, StyleX (Rust/SWC compiler, no Babel), Motion.

```bash
bun install
bun run dev          # localhost:3000
bun run check        # tsc + eslint. Run before calling anything done.
bun run test:rules   # the architecture rules below, as tests (fast)
bun run test:e2e     # production build, then 3D performance, sections, accessibility, Lighthouse
bun run build
```

Use `bun` / `bunx`. Never npm, yarn, or pnpm.

## The three rules

Every change follows these. When they conflict with convenience, they win.

### 1. Feature-driven structure

Code is grouped by what it is about, not by what kind of file it is. There is no top-level `components/`, `hooks/`, `utils/`, or `types/`. Each feature module sits directly under `src/`.

```
src/
  app/                 Routes only. Route groups per surface: (marketing) now; docs, API reference, dashboard later.
  sdk/                 The product's language, as model only: facts, run events, model providers, sample agents and the jobs they do.
  billing/             Pricing model. Every price the site shows comes from here.
  account/             Session. The seam auth plugs into.
  site/                Routes, logo and mark (also as a 3D solid, drawn live in the logo), the floor scene of jacks (jacks/) and a dropped ball (ball/), the hero's and the 404's; header, footer, the 404.
  marketing/           Landing sections, one folder each: hero/ (the jacks as agents: hover one and its job plays on its name tag) quickstart/ features/ (one folder per card: events/ bridge/ hosted-tools/ usage/, plus agents/ and sites/ the cards share) models/ (the provider stickers on the desk) model-brands/ pricing/ cta/ faq/
  ui/                  Design system and engine. Knows nothing about the site.
    tokens/            *.stylex.ts design tokens
    primitives/        Stack, Text, Heading, Button, Link, Surface, Section, Badge, StatusDot, ...
    styles/            Style maps many components add to their own: fills (a background and the ink that reads on it), truncation
    code/              Server-side Shiki highlighting, code cards, copy button
    tabs/  disclosure/ Accessible client controls
    graphics/          vector/ quaternion/ mat3/ random/ (the one maths kit, site and scripts alike: one operation per file, `Vec3`, `Quat` and `Mat3` live here), sdf/ (3D solids as distance functions: shapes/ and operations/, one function per file, meshed by meshSdf in the phases of surface-nets/; restOnFloor sets one down on three of its ends), prints/ (artwork printed on solids), solid-stage/ (solids in three.js: `SolidStage` is the React leaf, `StageRunner` its lifecycle, `Stage` the scene; built as they near the viewport and meshed a solid per task; by concern: camera/ lighting/ materials/ (finishes, smooth or procedurally textured like aged iron or chipped paint) floor/ (the shadow-catching floor, contact shadows, pools of light) pointer/ (drag, hover, pick) tracking/ (where pieces are on screen, for annotations) motion/ (baked tracks))
    annotate/          Annotations laid over a picture by shares of it, in a top layer above the page's content and under the header: pinned, name tag, shimmer text
    motion/            Motion provider, transition presets, Reveal, useTicker
    mock/              Product mocks, in parts: window (title bar, traffic lights), app (sidebar beside a page), toolbar, table head, status chip, sidebar, and a cursor that travels to tagged elements
    seo/               Structured data (JSON-LD)
    icons/ fonts/ global/
scripts/               Offline tools, never shipped: physics/ is a small rigid-body solver; bake-floor-drop.ts (`bun run bake:drop`) runs the floor-drop/ pipeline, which simulates the hero's jacks falling onto the floor, landing exactly where floor-scene-layout.ts lays them, into site/floor-scene/floor-drop.ts. A rules test re-bakes and fails if that file is stale.
tests/                 rules/ (bun test): the rules below, read from the source. e2e/ (Playwright against the production build, on the local Chrome): 3D first draw, meshing, long tasks, resize, frame rate; sections; axe in both schemes; Lighthouse. Budgets live in tests/e2e/budgets.ts.
```

Data and copy live in plain `.ts` files beside the components that render them (`quickstart-steps.ts`, `questions.ts`, `pricing.ts`). Components never hardcode product facts.

Modules that pull large libraries (Shiki, simple-icons) are `import "server-only"` and hand plain strings or tokens to the client. Keep it that way.

Dependencies point one way: `app -> feature modules -> ui`. `ui/` never imports from the site; feature modules never import `app/`. ESLint and the rules tests enforce both. A feature module may read another's model (`marketing` reads `sdk`), never its components. Inside `src/`, import by the `@/` alias only.

**Where code goes.** Feature-driven all the way down for anything with meaning on the site: a section, a scene, a mark, the motion of one object (`site/mark/rocking-rotation.ts`, `site/floor-scene/deflate.ts`). `ui/` is the site-agnostic toolkit: the design system and the engines (the 3D stage, distance fields, mocks). A whole kit stays together in `ui/` even when one feature uses it today; a helper tuned to one feature lives with that feature, and moves to `ui/` only once a second one needs it. Inside a kit, group by concern (`solid-stage/camera/`, `solid-stage/pointer/`), not by file type.

New concept? New module under `src/`. New section? New folder under its module.

### 2. Next.js and React idioms: compose small components

- Server Components by default. Add `"use client"` only to the smallest leaf that needs state, effects, or browser APIs, and pass Server Components through it as `children` (see `ui/motion/reveal.tsx`). Never mark a section or page as a client component to animate one element.
- Build UI from small components. A section composes primitives; a primitive does one visual job. If a component's JSX needs a comment to separate its parts, those parts are components.
- Name the parts. A component lays out named children, not runs of bare `div`s and `span`s: a group of elements that draws one thing (a header, a row, a list of steps) is its own component, so reading a section top-down reads the page.
- Props are the API. Variant props (`tone="muted"`, `gap="lg"`) over booleans that interact. Data flows in through props; nothing in `ui/` reaches into a feature module.
- Prefer platform features: `next/font`, `next/image`, Metadata API, route segments. Links go through `ui/primitives/link/link.tsx`, which wraps `next/link` and prefetches only when asked: most links lead to surfaces this app doesn't serve yet. Read `node_modules/next/dist/docs/` before using a Next API you are not sure of; this version differs from older training data.
- Interactive controls with real behaviour (dialog, popover, menu, tooltip, combobox, a mobile nav drawer) are built on [Base UI](https://base-ui.com), not by hand: focus trapping, dismissal, positioning and announcements are where hand-rolled controls break. Add it with the first one (check base-ui.com for the current package name). Wrap each part in a component under `ui/` (beside `tabs/` and `disclosure/`), styled with StyleX through `stylex.props`; feature code imports the wrapper, never Base UI. Move `ui/tabs/` and `ui/disclosure/` onto it in the same change, so every control comes from one place.
- No barrels. Import from the file that defines the name: `@/ui/primitives/stack/stack`, not `@/ui/primitives`. So no `index` modules, no `export … from` (types included), no export lists (`export { a, b }`), and nothing imported exported again under another name (`export const x = imported`). A name is exported once, where it is defined. `tests/rules/barrels.test.ts` checks each.

### 3. Unix philosophy: one thing per unit

- One export per file: a component, a hook, a function, a class, or one data object, named for the file. Types that describe that one thing may be exported beside it. Token files are the exception: one `*.stylex.ts` per concern.
- A file is something other modules import. A helper that serves only one module lives in it, unexported, below the component as its styles do, as its own named function or hook. It moves to its own file once a second module needs it, or when it is a concept the site names: a model, a kit operation, a seam, copy. No sidecar files for one caller.
- Names say what a thing is: nouns for data and components, verbs for functions (`tossStickers`, `cssToRgb`), no abbreviations (`pct`, `s`, `m`), and never a word the site already uses for something else (a 3D figure is not a "model", a sphere of a body is not a "ball"). The glossary in ARCHITECTURE.md lists the words taken.
- Reach for a class when state and the operations on it belong together (a clock and the moves it schedules, a drag, a stage); keep pure transforms as plain functions. State lives in named fields with named transitions (`press`, `drag`, `letGo`), never in `let`s shared across nested closures, and never in functions that return functions that return functions.
- Logic reads top-down. An entry point or a function that does a job names its steps first (`chooseDrops`, then `floorDropSource`; sample, place vertices, join quads) and leaves how each is done to the module that does it. A job with steps is a pipeline of modules in its own folder; rules a result must keep are a named list (`landingRules`), not early returns buried in the work.
- Tunables live in one config object per job, each named and documented with its unit: no unnamed numbers in logic.
- Data carries its own context: a fall knows its release time and frame rate (`fall.poseAt(time)`), rather than every caller looking up `RELEASE[index]`. "None" is `undefined`, not -1.
- No function body passes 50 lines; one that does is doing several things, so name them. Brand artwork in ui/icons/ is exempt.
- One concern per folder. A section's folder holds what that section shows, one subfolder per part a visitor can point at (a card, a scene), so the page maps onto the tree.
- A file that grows a second responsibility gets split, not sectioned with comments.
- Small, named, single-purpose modules over flexible multi-mode ones. Delete code rather than add a flag to it.
- File names are kebab-case and match their main export: `motion-provider.tsx` exports `MotionProvider`. A factory `createX` or `attachX` may live in `x.ts`.
- No module passes 300 lines; one that does has taken on a second concern.
- Comments explain something bespoke: a why, a unit, a trick. A comment that restates the code, or says what anyone who knows the domain already knows ("quaternion helpers"), is deleted. Every comment sits directly on the code it explains: no file headers, nothing floating above a blank line. What a module is for goes in the JSDoc (`/** */`) on its export, so it shows where the name is used; a function used away from its definition says what it is for and, with `@param`, what any parameter means whose name and type don't say it (units, ranges, what an index points into).
- No dev output: no `console` calls or diagnostic strings left in src/, scripts/ or tests/. A script that fails throws; one that succeeds is quiet.

## Styling: StyleX

StyleX is the only styling channel. No Tailwind, no CSS Modules, no inline `style`, no `className` strings. The one hand-written CSS file is `ui/global/reset.css`.

**Tokens** (`src/ui/tokens/*.stylex.ts`)
- `defineVars` for values that can change by theme or context: `color`, `space`, `radius`, typography, `layout`, motion timing.
- `defineConsts` for compile-time values: `media` breakpoints and feature queries, `container` queries (sized by the nearest `containerType` element). Condition keys must come from these token files: a local const as a key crashes the StyleX ESLint rule.
- Colors are semantic roles (`ink`, `inkMuted`, `canvas`, `accent`), never palette names. Components never contain a raw color, size, or duration; add or reuse a token. Text tokens hold 4.5:1 contrast on `canvas`, `surface` and `surfaceRaised` in both schemes; check before changing one. Brand marks in `ui/icons/` are artwork and keep their own colours.
- Token files must end in `.stylex.ts` and only export `defineVars`/`defineConsts`. ESLint enforces this.

**Components**
- `stylex.create` at the bottom of the file, after the component. One `styles` object for fixed styles, plus one map per variant prop (`sizeStyles`, `toneStyles`).
- Derive variant prop types from the map: `size?: keyof typeof sizeStyles`. The style map is the single source of truth for the API.
- Every primitive accepts `xstyle?: StyleXStyles` and passes it last to `stylex.props`, so the caller wins. Use `PrimitiveProps<E, Own>` (`ui/primitives/primitive-props.ts`) for components that take `as`; it removes `className`/`style` and types `ref` for the rendered element.
- Override from outside with `xstyle`, never by wrapping in a styled `div`.
- Conditions go inside the property: `{ padding: { default: space.md, [media.md]: space.xl } }`. Not nested selector blocks.
- Conditional styles are `cond && styles.x` inside `stylex.props`. No string concatenation, no runtime style objects.
- Need a style the primitives don't cover? Write it with `stylex.create` in the component that needs it. Promote it once a second component needs it: to a primitive (or a variant of one) when it draws something, or to a map in `ui/styles/` when it is a trait other elements take on, like a fill or truncation. Fills come from `fillStyles`, never as a hand-paired background and ink.

**Build pipeline.** `stylex.config.mjs` is shared by the Turbopack loader (`next.config.ts`) and the PostCSS extractor (`postcss.config.mjs`). Both must see identical options or class names and variable hashes diverge and styles vanish without an error. Change StyleX options only in `stylex.config.mjs`.

## Motion

- `MotionProvider` wraps the app in `LazyMotion strict` with `domAnimation` loaded after hydration. Animate with `import * as m from "motion/react-m"`; `motion.*` throws at runtime and is blocked by ESLint.
- Animated elements are client leaves. Wrap server content in a motion primitive (`Reveal`) rather than converting the parent.
- Durations and curves come from `ui/motion/transition.ts` (JS) and `ui/tokens/motion.stylex.ts` (CSS). They mirror each other; change both together.
- Animate `opacity` and `transform` only. Respect reduced motion: `MotionConfig reducedMotion="user"` and the reset handle the defaults; don't override them.

## Before done

- `bun run check` and `bun run test:rules` pass, and `bun run build` passes when config, tokens, or routes changed. Run `bun run test:e2e` for anything that touches the 3D stage, a section, colours or layout.
- New UI is in the right layer (`app` / a feature module / `ui`) and imports only downward.
- No raw values where a token exists, no `className`/`style` props, no new `"use client"` above a leaf.
- No drive-by refactors and no "clean up later" left in the change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
