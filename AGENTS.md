# www

Marketing site for [grit-sdk](https://github.com/stratum-labs/grit-sdk), an agent SDK for any provider that will grow into a managed agent library (same category as the OpenAI Agents SDK or Mastra). It is a library developers import, not an agent product.

Voice: a lightweight agent SDK that lets you plug in any provider. Speak as the only option: say what JAC does, never compare it to other SDKs or claim they are locked in. Don't call it a Python SDK or describe it as a loop.

Next.js 16 App Router on Turbopack, React 19, TypeScript, Bun, StyleX (Rust/SWC compiler, no Babel), Motion.

```bash
bun install
bun run dev          # localhost:3000
bun run check        # tsc + eslint. Run before calling anything done.
bun run test:rules   # the architecture rules below, as tests (fast)
bun run test:e2e     # production build, then 3D performance, sections, accessibility, Lighthouse
bun run test:visual  # production build, then every part of the page against its screenshot
bun run build
```

Use `bun` / `bunx`. Never npm, yarn, or pnpm.

## The three rules

Every change follows these. When they conflict with convenience, they win.

### 1. Feature-driven structure

Code is grouped by what it is about, not by what kind of file it is, so the tree mirrors the site: the site's own frame (`site/`: what's on every page, the 404, what JAC looks like) is a module, each surface a visitor reads (`marketing/`, `docs/`, later `account/`) is a module, each part they can point at is a folder inside it, and a part's own parts are folders inside that. There is no top-level `components/`, `hooks/`, `utils/`, or `types/`, and no catch-all module (`common/`, `shared/`). Each feature module sits directly under `src/`.

```
src/
  app/                 Routes only. Route groups per surface: (marketing) and (docs) now; API reference, dashboard later.
  marketing/           The landing page. Model it shares: anchors.ts, runEvent.ts, providers/ (model providers, their marks and colours). Each section is a sub-module, in page order:
    Hero/              AgentsFigure/ (the jacks as agents: hover one and its job plays on its name tag; AgentJobsOverlay/), HeroActions
    Quickstart/        QuickstartIntro/, QuickstartCodeColumn/ (InstallCard/, StepCard/, RunOutput/)
    Models/            LeadSwap/ (the model named in the heading), OverheadDesk/ (the desk under the copy), ProviderStage/ (overhead/, desk/ and stickers/: the provider stickers on the desk, seen from above)
    Features/          FeatureCard/, then one folder per card: events/ bridge/ hostedTools/ usage/, each split into the parts a visitor can point at (bridge/CloudConsole/ServiceLogs/); agents/ and sites/ hold what the cards share
    Pricing/ Cta/ Faq/
  docs/                The docs at /docs, mirroring the sidebar as marketing/ mirrors the home page. What a page says, and when something earns a group, page or section, follows DOCS.md. Docs.tsx is the three columns every page sits in: Sidebar/ (every page, by group, the open one lit from the address), the page, OnThisPage/. On a phone, PagesMenu/ opens the sidebar from the header instead. To change a page, open its group, then its page:
    CmdK/              The ⌘K search in the docs' header: Results/ (the list) and Preview/ (the pane beside it), the Footer, searchIndex/ (every section, built from the Markdown and served at /docs/search.json, then loaded and searched in the browser) and match/ (marking the words that matched)
    GetStarted/        Overview/ (the docs' home: Hero/, HostedTools/, Explore/), Quickstart/, Providers/, Pricing/, ReleaseNotes/ (what shipped, as a timeline: notes/ holds a file per note, releaseNotesSnippet.ts writes them into the page's Markdown by month, releaseTimeline.ts reads the months and dated entries back, ReleaseTimeline/ draws them)
    Agents/            Agents/ Runs/ StreamingEvents/ UiLabels/ UsageAndCost/ Transcripts/
    Tools/             Tools/ YourTools/ ClientTools/ WebSearch/ FetchPage/ WatchYoutube/
    Reference/         PythonReference/ Typescript/ Errors/ Faq/ ApiReference/
                       Each page's folder holds its Markdown (yourTools.md), the component named for it (YourTools.tsx, drawing it with MarkdownPage), and what only it uses (yourToolsFlow.ts, the diagram on Your tools)
    md/                Markdown into the docs' blocks: parseDocsMarkdown.ts, codeSample.ts (a code fence's info string), snippets/ (`{{name}}` placeholders: docsSnippets.ts and expandSnippets.ts, then the fences/ and tables/ they're built from), and primitives/ (what every page draws: MarkdownPage/ with its Article/; MarkdownBody/ with MarkdownInline and blocks/, a component per block; CodeGroup/ with TabbedSamples/ and codeLanguage/, the reader's language across cards and pages; ToolCallFlow/)
    catalog/           The pages as a whole: their order and groups (docsNav.ts), where each one's Markdown lives, how it's read, the route's page by slug, and each page as Markdown at /docs/<slug>.md, /llms.txt and /llms-full.txt
  billing/             Pricing model. Every price the site shows comes from here, written out by toolPrice.ts.
  account/             Session. The seam auth plugs into.
  site/                The site's own frame and identity: Header/ Footer/ NotFound/ (the 404), Logo/ (the wordmark, and mark/: the JAC jack, flat and as a live 3D solid), floorScene/ (the jacks in jacks/ and the ball in ball/, the hero's and the 404's; floorDrop.ts is baked), product.ts (name, tagline, facts), sdkLanguages.ts (the SDKs' languages, in the order every code tab shows them), routes.ts
  ui/                  Design system and engine. Knows nothing about the site.
    tokens/            *.stylex.ts design tokens
    primitives/        Box (every styling prop on the tokens), and on it Stack, Text, Heading, Tile, TextLink, VisuallyHidden; Button, Link, Section, FigureSection, Badge, StatusDot, Eyebrow
    code/              A highlighted sample (CodeBlock, drawing CodeTokens), the copy button and language marks; CodeCard/ (the card and its header) and highlight/ (server-side Shiki: tokenize and the two themes)
    Tabs/ Disclosure/  Accessible client controls, on Base UI (TabsGroup: several Tabs that pick as one)
    CommandPalette/    A search over a list, on Base UI's dialog and autocomplete: the trigger, input and body (the list with a preview beside it); shell/ (the dialog it opens in on a wide screen, and the hook that picks a BarPanel instead on a phone), CommandList/ (groups and items), CommandFooter/ (hints of keys) and shortcut/ (the key that opens it, and the modifier this platform names)
    BarPanel/          A phone's panel filling the screen below the top bar, on Base UI's dialog: what the menu and the search open in
    NavMenu/           A site's links on a phone: a two-line button in the top bar opening them in a BarPanel
    CardStack/         A deck whose front card is readable and the rest peek out above it
    SequenceDiagram/   Who talks to whom: a dashed lifeline per lane, each message a card on a rung between two
    graphics/          vector/ quaternion/ mat3/ random/ (the one maths kit, site and scripts alike: one operation per file, `Vec3`, `Quat` and `Mat3` live here), sdf/ (3D solids as distance functions: shapes/ and operations/, one function per file, meshed by meshSdf in the phases of surfaceNets/; restOnFloor sets one down on three of its ends), prints/ (artwork printed on solids), SolidStage/ (solids in three.js: `SolidStage` is the React leaf, `StageRunner` its lifecycle, `Stage` the scene; built as they near the viewport and meshed a solid per task; by concern: camera/ lighting/ materials/ (finishes, smooth or procedurally textured like aged iron or chipped paint) floor/ (the shadow-catching floor, contact shadows, pools of light) pointer/ (drag, hover, pick) tracking/ (where pieces are on screen, for annotations) motion/ (baked tracks))
    annotate/          Annotations laid over a picture by shares of it, in a top layer above the page's content and under the header: a pin that follows a moving point, name tag, ticker tag, shimmer text
    motion/            Motion provider, transition presets, Reveal, useTicker, isMoving (a Base UI part on its way in or out)
    mock/              Product mocks, in parts: window (title bar, traffic lights), app (sidebar beside a page), toolbar, table head, status chip, sidebar, and a cursor that travels to tagged elements
    seo/               Structured data (JSON-LD)
    icons/ fonts/ global/
scripts/               Offline tools, never shipped: physics/ is a small rigid-body solver; bakeFloorDrop.ts (`bun run bake:drop`) runs the floorDrop/ pipeline, which simulates the hero's jacks falling onto the floor, landing exactly where floorSceneLayout.ts lays them, into site/floorScene/floorDrop.ts. A rules test re-bakes and fails if that file is stale.
tests/                 Grouped by concern, so where a test lives says what it guards. rules/ (bun test): the rules below, read from the source, by rule: structure/ (dependencies, the docs' tree, the baked drop), idioms/ (client boundaries, composition, routes, barrels), unix/ (units, classes, functions, comments, console), styling/; the readers they share sit at its root. e2e/ (Playwright against the production build, on the local Chrome), by what it covers: stage/ (3D first draw, meshing, long tasks, resize, frame rate, and the hero's opening on a desktop and a throttled phone: no shader compiled mid-drop), marketing/ (the home page's sections, the FAQ's data), site/ (the 404), docs/ (every page, its Markdown and its links; cmdK/: the search's keys and its speed: first open, results, preview), audits/ (checks across pages: layout shift at desktop and phone widths, none allowed; axe in both schemes; Lighthouse). Budgets live in tests/e2e/budgets.ts. A new surface gets its own folder in each. visual/: every part of the home page and the 404, in both schemes, at desktop and phone widths, against its screenshot in visual/snapshots/ (per platform; after a deliberate change, rerun with `--update-snapshots=all`, since a plain `--update-snapshots` keeps any old screenshot within the 0.2% tolerance, and look at what changed).
```

Data and copy live in plain `.ts` files beside the components that render them (`quickstartSteps.ts`, `questions.ts`, `pricing.ts`). Components never hardcode product facts, nor words, in their text or their props (`label="…"`).

Modules that pull large libraries (Shiki, simple-icons) are `import "server-only"` and hand plain strings or tokens to the client. Keep it that way.

Dependencies point one way: `app -> feature modules -> ui`. `ui/` never imports from the site; feature modules never import `app/`. ESLint and the rules tests enforce both. A feature module may read another's model (`marketing` reads `billing`), never its components: only `ui/`'s components are shared (`marketing/Hero` reads `site/floorScene/floorScene.ts`; it never imports a `site/` component). Inside `src/`, import by the `@/` alias only.

**Where code goes.** Feature-driven all the way down for anything with meaning on the site: a section, a scene, a mark, the motion of one object (`site/Logo/mark/rockingRotation.ts`, `site/floorScene/deflate.ts`). `ui/` is the site-agnostic toolkit: the design system and the engines (the 3D stage, distance fields, mocks). A whole kit stays together in `ui/` even when one feature uses it today; a helper tuned to one feature lives with that feature, and moves to `ui/` only once a second one needs it. Inside a kit, group by concern (`SolidStage/camera/`, `SolidStage/pointer/`), not by file type.

A folder holds a component's parts once it has more than a few: the folder is named for the component, its entry file (`ToolCallsTable/ToolCallsTable.tsx`) comes first, and each part with parts of its own gets its own folder in turn.

New concept? New module under `src/`. New section? New folder under `marketing/`.

### 2. Next.js and React idioms: compose small components

- Server Components by default. Add `"use client"` only to the smallest leaf that needs state, effects, or browser APIs, and pass Server Components through it as `children` (see `ui/motion/Reveal.tsx`). Never mark a section or page as a client component to animate one element.
- Build UI from small components. A section composes primitives; a primitive does one visual job. If a component's JSX needs a comment to separate its parts, those parts are components.
- Name the parts. A component lays out named children, not runs of bare `div`s and `span`s: a group of elements that draws one thing (a header, a row, a list of steps) is its own component, so reading a section top-down reads the page.
- Props are the API. Variant props (`tone="muted"`, `gap="lg"`) over booleans that interact. Data flows in through props; nothing in `ui/` reaches into a feature module.
- Prefer platform features: `next/font`, `next/image`, Metadata API, route segments. Links go through `ui/primitives/Link/Link.tsx`, which wraps `next/link` and prefetches only when asked: most links lead to surfaces this app doesn't serve yet. Read `node_modules/next/dist/docs/` before using a Next API you are not sure of; this version differs from older training data.
- Interactive controls with real behaviour (dialog, popover, menu, tooltip, combobox, a mobile nav drawer) are built on [Base UI](https://base-ui.com), not by hand: focus trapping, dismissal, positioning and announcements are where hand-rolled controls break. The package is `@base-ui/react`. Wrap each part in a component under `ui/` (beside `Tabs/`, `Disclosure/` and `CommandPalette/`), styled with StyleX through `stylex.props`; feature code imports the wrapper, never Base UI. A style that follows a part's state (highlighted, opening) comes through its `render` prop and Base UI's `mergeProps`, since components take no `className`.
- No barrels. Import from the file that defines the name: `@/ui/primitives/Stack/Stack`, not `@/ui/primitives`. So no `index` modules, no `export … from` (types included), no export lists (`export { a, b }`), and nothing imported exported again under another name (`export const x = imported`). A name is exported once, where it is defined. `tests/rules/idioms/barrels.test.ts` checks each.

### 3. Unix philosophy: one thing per unit

- One export per file: a component, a hook, a function, a class, or one data object, named for the file. Types that describe that one thing may be exported beside it. Token files are the exception: one `*.stylex.ts` per concern. Route files are the other: they export only the names Next reads (`default`, `metadata`, `generateStaticParams`, `GET`, …), each with a JSDoc and a body of one statement that hands off to a feature module, with no callback, branch or loop of their own (`tests/rules/idioms/routes.test.ts`).
- One unit per file: at most one component or class, exported or not. A second component in a file, however small (a row, a cell), is its own file. Its other functions are that unit's helpers. `tests/rules/unix/units.test.ts` checks.
- A file is something other modules import. A helper that serves only one module lives in it, unexported, as its own named function or hook. Where it goes depends on what the file exports (`tests/rules/unix/units.test.ts`). A plain function opens the file, after its imports, types and constants, and each helper sits below the first function that calls it, so the file reads top-down from what it does to how (the stepdown rule; function declarations hoist). A component, hook, class or data object comes last, its helpers above it, so the file reads up to what it builds. A helper moves to its own file once a second module needs it, or when it is a concept the site names: a model, a kit operation, a seam, copy. No sidecar files for one caller.
- Names say what a thing is: nouns for data and components, verbs for functions (`scatterStickers`, `cssToRgb`), no abbreviations (`pct`, `s`, `m`), and never a word the site already uses for something else (a 3D figure is not a "model", a sphere of a body is not a "ball"). The glossary in ARCHITECTURE.md lists the words taken.
- Reach for a class when state and the operations on it belong together (a clock and the moves it schedules, a drag, a stage); keep pure transforms as plain functions. State lives in named fields with named transitions (`press`, `drag`, `letGo`), never in `let`s shared across nested closures, and never in functions that return functions that return functions.
- A class carries its own helpers: a function only the class in its module uses is a `private static` method (or a private method, if it reads the instance's state), not a module-level function beside it. `tests/rules/unix/classes.test.ts` checks.
- Logic reads top-down. An entry point or a function that does a job names its steps first (`chooseDrops`, then `floorDropSource`; sample, place vertices, join quads) and leaves how each is done to the module that does it. A job with steps is a pipeline of modules in its own folder; rules a result must keep are a named list (`landingRules`), not early returns buried in the work.
- Tunables live in one config object per job, each named and documented with its unit: no unnamed numbers in logic.
- Data carries its own context: a fall knows its release time and frame rate (`fall.poseAt(time)`), rather than every caller looking up `RELEASE[index]`. "None" is `undefined`, not -1.
- No function body passes 50 lines; one that does is doing several things, so name them. Brand artwork in ui/icons/ is exempt.
- One concern per folder. A section's folder holds what that section shows, one subfolder per part a visitor can point at (a card, a scene), so the page maps onto the tree.
- A file that grows a second responsibility gets split, not sectioned with comments.
- Small, named, single-purpose modules over flexible multi-mode ones. Delete code rather than add a flag to it.
- A file is named exactly as its export: PascalCase for a component or class (`MotionProvider.tsx`, `StageRunner.ts`), camelCase for everything else (`useTicker.ts`, `pricing.ts`). A factory `createX` or `attachX` lives in `x.ts`, an UPPER_SNAKE constant in its camelCase name (`HERO_BALL_INDEX` in `heroBallIndex.ts`), a file of one type under the type's name (`Vec3.ts`). Next's route files keep the names Next gives them.
- A folder named for the component it holds is PascalCase (`Hero/Hero.tsx`); every other folder is camelCase (`floorScene/`, `hostedTools/`). No kebab-case or snake_case anywhere.
- No module passes 300 lines; one that does has taken on a second concern.
- Comments explain something bespoke: a why, a unit, a trick. A comment that restates the code, or says what anyone who knows the domain already knows ("quaternion helpers"), is deleted. Every comment sits directly on the code it explains: no file headers, nothing floating above a blank line. Everything a caller sees has a JSDoc: every export, and every public field, method and constructor that takes arguments on an exported class, `dispose()` included (say what it frees). What a module is for goes in the JSDoc (`/** */`) on its export, so it shows where the name is used; a function used away from its definition says what it is for and, with `@param`, what any parameter means whose name and type don't say it (units, ranges, what an index points into).
- No dev output: no `console` calls or diagnostic strings left in src/, scripts/ or tests/. A script that fails throws; one that succeeds is quiet.

## Styling: StyleX

StyleX is the only styling channel. No Tailwind, no CSS Modules, no inline `style`, no `className` strings. The one hand-written CSS file is `ui/global/reset.css`.

**Tokens** (`src/ui/tokens/*.stylex.ts`)
- `defineVars` for values that can change by theme or context: `color`, `space`, `radius`, typography, `layout`, motion timing.
- `defineConsts` for compile-time values: `media` breakpoints and feature queries, `container` queries (sized by the nearest `containerType` element). Condition keys must come from these token files: a local const as a key crashes the StyleX ESLint rule.
- Colors are semantic roles (`ink`, `inkMuted`, `canvas`, `accent`), never palette names. Components never contain a raw color, size, or duration; add or reuse a token. Every token is read somewhere: one nothing reads is deleted. Text tokens hold 4.5:1 contrast on `canvas`, `surface` and `surfaceRaised` in both schemes; check before changing one. Brand marks in `ui/icons/` are artwork and keep their own colours.
- Token files must end in `.stylex.ts` and only export `defineVars`/`defineConsts`. ESLint enforces this.

**Primitives own the styles.** The design system in `ui/primitives/` draws everything a feature needs through props; feature components compose them and hold no styles of their own.
- `Box` is the base: any element (`as`), with every token-driven style as a prop: padding, margins, `push`, `radius`, `fill` (a background and the ink that reads on it, paired, never hand-picked), `border`, `ruled`, `position`, `overflow`, `shadow`, `pointer`, `grow`, `fixed`, and sizes (`width={148}`, `maxWidth="44ch"`, `height="full"`). `Stack` (flex: `direction`, `gap`, `align`, `justify`, `wrap`), `Text` (`size`, `tone`, `weight`, `leading`, `mono`, `caps`, `truncate`, `clamp`, ...), `Heading`, `Tile` and `VisuallyHidden` are each a `Box` with their own props on top, so every Box prop works on them too: `<Text width={52} fill="accent" radius="sm">` is a badge.
- No component writes `stylex.create`, in `ui/` or out of it: its styles go in its sibling `Name.styles.ts`, which exports one documented `styles` object that only `Name.tsx` imports, so the component reads as markup. A feature component needs one only for what the primitives don't cover (a keyframe, a container-query display, a one-off measure). `tests/rules/styling/styling.test.ts` checks.
- When the same bespoke style turns up in a second component, it becomes a prop on a primitive, not a second copy.
- In `ui/`, a component with variant props groups its maps in that one `styles`: `base` for fixed styles, then a map per variant prop, named for it (`styles.size`, `styles.tone`). Derive variant prop types from the map: `size?: keyof typeof styles.size`. The style map is the single source of truth for the API. StyleX's compiler wants each `stylex.create` bound to its own name, so the styles file binds each map (`const sizeStyles = stylex.create(…)`) and exports them grouped (`export const styles = { base, size: sizeStyles }`); `@stylexjs/no-unused` is off for styles files, since the maps are read beside them.
- Every primitive accepts `xstyle?: StyleXStyles` and passes it last to `stylex.props`, so the caller wins. Use `PrimitiveProps<E, Own>` (`ui/primitives/PrimitiveProps.ts`) for components that take `as`; it removes `className`/`style` and types `ref` for the rendered element.
- Override from outside with props or `xstyle`, never by wrapping in a styled `div`.
- Conditions go inside the property: `{ padding: { default: space.md, [media.md]: space.xl } }`. Not nested selector blocks.
- Conditional styles are `cond && styles.x` inside `stylex.props`. No string concatenation, no runtime style objects.

**Build pipeline.** `stylex.config.mjs` is shared by the Turbopack loader (`next.config.ts`) and the PostCSS extractor (`postcss.config.mjs`). Both must see identical options or class names and variable hashes diverge and styles vanish without an error. Change StyleX options only in `stylex.config.mjs`.

## Motion

- `MotionProvider` wraps the app in `LazyMotion strict` with `domAnimation` loaded after hydration. Animate with `import * as m from "motion/react-m"`; `motion.*` throws at runtime and is blocked by ESLint.
- Animated elements are client leaves. Wrap server content in a motion primitive (`Reveal`) rather than converting the parent.
- Durations and curves come from `ui/motion/transition.ts` (JS) and `ui/tokens/motion.stylex.ts` (CSS). They mirror each other; change both together.
- Animate `opacity` and `transform` only. Respect reduced motion: `MotionConfig reducedMotion="user"` and the reset handle the defaults; don't override them.

## Before done

- `bun run check` and `bun run test:rules` pass, and `bun run build` passes when config, tokens, or routes changed. Run `bun run test:e2e` for anything that touches the 3D stage, a section, colours or layout, and `bun run test:visual` for anything that changes how a part of the page looks.
- New UI is in the right layer (`app` / a feature module / `ui`) and imports only downward.
- No raw values where a token exists, no `className`/`style` props, no `stylex.create` in a component, no new `"use client"` above a leaf.
- No drive-by refactors and no "clean up later" left in the change.
- A docs change follows DOCS.md: where it goes, the order of its sections, its lead and headings, samples in both languages, and product facts through placeholders.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
