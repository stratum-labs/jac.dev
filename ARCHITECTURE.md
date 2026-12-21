# Architecture

How the JAC marketing site is put together: what it is for, how the code is laid out, and the tooling behind its 2D product mocks; the 3D figures have their own file, [3D.md](3D.md). For the rules every change follows (layering, StyleX, Motion), see [AGENTS.md](AGENTS.md); this file is the map, that one is the law.

## Purpose

The site markets **JAC**, an agent SDK for any provider: a library developers import to give agents tools, run them on any model, and stream every step to their UI as events. It is not an agent product. The site's job is to say that in seconds and then show it: a hero where three toy jacks are agents at work, a quick start, the models it runs on, and the features, each with a live visual.

## Stack

Every dependency is open source and pinned in `package.json`. The big frameworks are backed by companies; the rows to watch are the small projects one person keeps, and their Why says what to do if one stalls. Maintainers are the most active contributors on GitHub, as of November 2026.

| Concern | Tool | Why | Source | Maintained by |
| --- | --- | --- | --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19 | Server Components by default, so only the leaves that move ship JavaScript; every page and route handler, the docs' Markdown and `llms.txt` included, prerenders at build | MIT · [nextjs.org](https://nextjs.org) · [vercel/next.js](https://github.com/vercel/next.js); MIT · [react.dev](https://react.dev) · [react/react](https://github.com/react/react) | Vercel; the React team |
| Language | TypeScript | Types across the site, scripts and tests; its compiler API is also what the rules tests read the source with | Apache-2.0 · [typescriptlang.org](https://www.typescriptlang.org) · [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | Microsoft |
| Runtime | Bun (`bun` / `bunx` only) | One tool installs, runs the scripts and runs the rules tests (`bun test`), with TypeScript straight from source | MIT · [bun.sh](https://bun.sh) · [oven-sh/bun](https://github.com/oven-sh/bun) | Oven |
| Styling | StyleX | Atomic CSS compiled at build, with typed tokens and themes, so styles cost nothing at runtime and a raw value can't slip in | MIT · [stylexjs.com](https://stylexjs.com) · [facebook/stylex](https://github.com/facebook/stylex) | Meta's StyleX team (nmn, mellyeliu, necolas) |
| StyleX compiler | `@stylexswc/nextjs-plugin`, `@stylexswc/postcss-plugin` | Compiles StyleX in Rust, through SWC, so Turbopack keeps its compiler in place of Babel. Every style passes through it: it's active (last released November 2026), and if it stalls the fallback is StyleX's own Babel plugin, at the cost of the SWC path | MIT · [Dwlad90/stylex-swc-plugin](https://github.com/Dwlad90/stylex-swc-plugin) (no site) | One maintainer, Dwlad90: a community project, not Meta's |
| Animation | Motion (`LazyMotion strict`, `m.*` components) | Springs and layout animation; `LazyMotion` loads its features after hydration, so the first load stays small | MIT · [motion.dev](https://motion.dev) · [motiondivision/motion](https://github.com/motiondivision/motion) | Motion, led by its author, mattgperry |
| 3D | three.js 0.180, with solids modelled as signed distance functions and meshed in house | The renderer for the jacks and the ball; their shapes are code (distance functions), not model files. It releases monthly and its API moves between versions, so it's pinned | MIT · [threejs.org](https://threejs.org) · [mrdoob/three.js](https://github.com/mrdoob/three.js) | mrdoob, Mugen87, sunag and a large community |
| Controls | Base UI (`@base-ui/react`) | Unstyled, accessible dialog, autocomplete, tabs and collapsible: focus, dismissal and ARIA come built in, and StyleX draws them through their `render` props | MIT · [base-ui.com](https://base-ui.com) · [mui/base-ui](https://github.com/mui/base-ui) | MUI (atomiks, michaldudak) |
| Docs Markdown | marked | Its lexer turns a page into tokens, through `md/parseDocsMarkdown.ts`; the docs draw their own blocks from them, so a construct they don't draw throws at build rather than rendering unstyled. Active, last released November 2026 | MIT · [marked.js.org](https://marked.js.org) · [markedjs/marked](https://github.com/markedjs/marked) | The markedjs organisation (UziTech, styfle), created by chjj |
| Docs search | MiniSearch | Full-text search in the browser, with prefix and fuzzy matching and fields weighted: the index is built from the Markdown at build, with no search service to run. Small and stable, but its last release and commit were in September 2025; only `CmdK/searchIndex/SearchIndex.ts` touches it, so replacing it means changing one class | MIT · [lucaong.github.io/minisearch](https://lucaong.github.io/minisearch/) · [lucaong/minisearch](https://github.com/lucaong/minisearch) | One maintainer, lucaong |
| Code highlighting | Shiki, server only | Editor-grade highlighting in the site's own themes; it runs on the server, so the browser gets coloured tokens and never the highlighter | MIT · [shiki.style](https://shiki.style) · [shikijs/shiki](https://github.com/shikijs/shiki) | The shikijs organisation (antfu, octref) |
| Interface icons | lucide-react | Interface icons, imported one at a time | ISC · [lucide.dev](https://lucide.dev) · [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | The lucide-icons organisation (ericfennis, karsa-mistmere, jguddas) |
| Brand marks | simple-icons, server only | Providers' and languages' marks; too big to ship, so server only. The code is public domain, but each mark stays its owner's trademark | CC0-1.0 · [simpleicons.org](https://simpleicons.org) · [simple-icons/simple-icons](https://github.com/simple-icons/simple-icons) | The simple-icons organisation |
| Server boundary | `server-only` | Importing a server module from a client one fails the build, which keeps Shiki, simple-icons and the docs' file reads out of the bundle. Unchanged since 2022, by design: it's an empty module | MIT · a marker package on npm, with no repo or site | sebmarkbage, of the React team |
| End-to-end and screenshots | Playwright, on the local Chrome | Drives the production build for e2e, performance and screenshot tests (see "Tests") | Apache-2.0 · [playwright.dev](https://playwright.dev) · [microsoft/playwright](https://github.com/microsoft/playwright) | Microsoft |
| Accessibility | axe-core (`@axe-core/playwright`) | Checks pages and the open search against WCAG in both schemes. MPL is copyleft per file: edits to its files would have to be shared. It's a dev dependency, never shipped | MPL-2.0 · [deque.com/axe](https://www.deque.com/axe/) · [dequelabs/axe-core-npm](https://github.com/dequelabs/axe-core-npm) | Deque |
| Scores | Lighthouse | Scores the home page's performance, accessibility, best practices and SEO against budgets | Apache-2.0 · [developer.chrome.com/docs/lighthouse](https://developer.chrome.com/docs/lighthouse) · [GoogleChrome/lighthouse](https://github.com/GoogleChrome/lighthouse) | Google Chrome |
| Linting | ESLint (`eslint-config-next`, StyleX's plugin) | Next's rules, StyleX's (valid properties, tokens as condition keys), and the import directions | MIT · [eslint.org](https://eslint.org) · [eslint/eslint](https://github.com/eslint/eslint) | The ESLint team; Vercel and Meta for the two configs |

```bash
bun run dev        # localhost:3000
bun run check      # tsc + eslint
bun run test       # rules tests, then the production build's e2e suite (see "Tests")
bun run test:visual # the production build's parts against their screenshots
bun run build
bun run bake:drop  # re-simulate the hero's jack drop (see "Baked physics" in 3D.md)
```

## Structure

```
src/
  app/          Routes only: the home page, the 404, the icon.
  marketing/    The landing page, a sub-module per section in page order: Hero/ Quickstart/ Models/ Features/ (a folder per card) Pricing/ Cta/ Faq/;
                and the model they share: anchors, run events, model providers (providers/).
  docs/         The docs, a folder per sidebar group and page: each page's Markdown and component, drawn with md/primitives/, also served as Markdown for LLMs.
  billing/      Pricing.
  account/      Session (the seam auth plugs into).
  site/         The site's own frame and identity: the header, footer and 404; the logo and the JAC mark (flat and live 3D); the floor scene of jacks and a ball; the product's facts; routes.
  ui/           The design system and engines. Knows nothing about JAC.
    tokens/       StyleX tokens: color, space, radius, typography, layout, media, container, motion, shadow, layer.
    primitives/   Box (every token-driven style as a prop) and, built on it, Stack, Text, Heading, Tile, TextLink, VisuallyHidden; Button, Link, Section, FigureSection, Badge, StatusDot, Eyebrow.
    graphics/     Figure tooling: vector/ quaternion/ mat3/ random/ (the one maths kit), sdf/ (with surfaceNets/), prints/, SolidStage/ (3D, grouped by concern).
    annotate/     Labels laid over a figure: top layer, a pin that follows a moving point, name tag, ticker tag, shimmer text.
    mock/         Product mocks, in parts: window, app layout, toolbar, table head, status chip, sidebar, cursor.
    seo/          Structured data.
    CardStack/ SequenceDiagram/ code/ Tabs/ Disclosure/ motion/ icons/ fonts/ global/
scripts/        Offline tools, never shipped: a rigid-body solver (physics/) and the drop bake (floorDrop/).
tests/          rules/ (architecture, read from the source, a folder per AGENTS.md rule), e2e/ (the production build in Chrome, a folder per surface or concern: stage/ marketing/ site/ docs/ audits/) and visual/ (its parts against their screenshots).
```

Imports point one way, `app → feature modules → ui`, and ESLint and the rules tests enforce it. A feature module may read another's model (marketing reads billing's prices), never its components: only `ui/`'s components are shared. Anything with meaning on the site lives in its feature module; `ui/` holds whole kits that know nothing of the site (see AGENTS.md, "Where code goes").

### The pages

**Home** (`app/(marketing)/page.tsx`), top to bottom: Hero, Quickstart, Models, Features, Pricing, CTA, FAQ. The FAQ is also published as a schema.org `FAQPage` for search.

**Docs** (`app/(docs)/`): `/docs`, the overview, and `/docs/<slug>` for every other page, each drawn from its Markdown (see [Docs](#docs)).

**404** (`app/not-found.tsx`): "We dropped the ball", beside the jacks and a ball that drops in, bounces, and goes flat.

## 3D figures

Every 3D figure (the hero's jacks and ball, the 404, the live logo in the header and footer, the provider stickers in the models section) runs on one pipeline. A solid is modelled as a signed distance function (`ui/graphics/sdf/`), meshed once, and handed to a stage that poses, lights and draws it with three.js (`ui/graphics/SolidStage/`). The scene the hero and the 404 share lives in `site/floorScene/`; the hero's jack drop is simulated offline in `scripts/` and baked into a file; the labels over a figure are HTML, in `ui/annotate/`. How each part works, and where to go to change it, is in [3D.md](3D.md).

## Docs

The docs at `/docs` are the second surface after the home page. What their pages say, and when something earns a group, a page or a section, is set in [DOCS.md](DOCS.md). This section covers how they're built, and why each piece is built the way it is.

### A page is Markdown in a folder named for it

Each page is plain Markdown in its own folder, under its group's folder, as the sidebar lists it. Your tools is `src/docs/Tools/YourTools/yourTools.md`. Beside it are `YourTools.tsx`, which draws it in one line (`<MarkdownPage slug="your-tools" />`), and anything only that page uses (`yourToolsFlow.ts`, its diagram). `catalog/docsNav.ts` lists the pages by group, in sidebar order. A page's slug names its URL (`/docs/your-tools`) and, with its group, its folder and its file. `catalog/docsPages.ts` maps each slug to its component.

- **Why Markdown, not JSX.** One file serves every place a page is read:
  - the page;
  - `/docs/<slug>.md` and "Copy for LLM";
  - `/llms.txt` and `/llms-full.txt`;
  - the ⌘K index.

  It's also what a writer edits: prose with no components in the way.
- **Why a folder per page, under its group.** To change a page, you open its group, then its page, the same way marketing/ mirrors the home page. `tests/rules/structure/docsPages.test.ts` fails when the tree and the sidebar disagree: a listed page missing its folder, Markdown, component or registry entry, or Markdown that no listed page owns.

### From Markdown to a page

`catalog/docsCatalog.ts` (`docsCatalog`) is the one reader of the pages:
- each one's source and metadata;
- the slugs each route builds;
- the groups, with each page's title and lead;
- `llms.txt` and `llms-full.txt`.

It reads from disk on every call, with no cache. In dev an edit shows on the next request, and the production build prerenders every page ahead anyway.

A page's source goes through three steps:

1. **`md/snippets/expandSnippets.ts`** replaces each `{{name}}` placeholder with Markdown built from the site's own data. The data comes from the page that owns it, or from `billing/`, the home page's quick start, its models section or its FAQ (DOCS.md lists them). So a price, an install command or the first request is written once, and the docs can't drift from the home page.
2. **`md/parseDocsMarkdown.ts`** turns the Markdown into a small set of typed blocks: headings, paragraphs, lists, code samples, callouts, tables, flows. Anything else (raw HTML, a plain quote, a nested list, an unknown language) throws, so the build fails rather than drawing something no one designed.
3. **`md/primitives/`** draws the blocks:
   - `MarkdownPage/` lays out the article: its header, with "View as Markdown", "Copy for LLM" and any action set in the nav.
   - `MarkdownBody/` draws a component per block.
   - `CodeGroup/` turns neighbouring code fences into one card with a tab each.
   - `ToolCallFlow/` draws a `flow` block as a sequence diagram, on `ui/SequenceDiagram/`.

The reader's language lives in the docs layout (`CodeGroup/codeLanguage/CodeLanguageProvider`), so picking TypeScript on one card switches every card on this page and the next. Code is highlighted on the server, with Shiki (`ui/code/highlight/`). The browser gets coloured tokens, never the highlighter.

### The frame, and the overview

`Docs.tsx` is the three columns every page sits in, after docs.x.ai's: `Sidebar/` (every page by group), the reading column, and `OnThisPage/`, the page's `##` and `###` headings. On a phone the side columns are gone, and `PagesMenu/` puts the sidebar behind a two-line button in the header, which opens it in a panel filling the screen below the header (`ui/BarPanel/`), with log in and sign up over the pages, since the header drops them there. The sidebar lights the open page from the address, so it's the same list in both places.

The overview (`/docs`) is one of two designed pages, with the release notes (below):
- a hero whose tabs switch its code between an agent (the first request), its events and its tools;
- the hosted tools' cards;
- every page by group, read from `docsCatalog.groups()`, so a new page appears there by itself.

Its code rises out of warm panels, as the home page's quick start does (`GetStarted/Overview/Hero/RisingCodePanel/`). Its Markdown, `overview.md`, carries the same substance for "View as Markdown" and LLMs.

### Release notes

`/docs/release-notes` is the docs' changelog, the last page in Get started, after docs.x.ai's: the docs' header and actions over a timeline, each month a heading and each entry dated on a rail at the left, a dot on the line beside the date. The date and its dot stick under the header while their entry scrolls by, and let go as it ends. Its months and entries are listed under "On this page". It's a docs page like any other, so it's in the sidebar, ⌘K, `/docs/release-notes.md` and `llms.txt` with nothing of its own. The overview's Resources and the footer link to it as well (`routes.releaseNotes`).

Each note is a file of its own in `ReleaseNotes/notes/`, named as its title is (`v0.1.0.md`, `steerARun.md`), its first line its date and title: `# 30 November 2026: v0.1.0`. The page's own `releaseNotes.md` holds only its title, then `{{release-notes}}`: `releaseNotesSnippet.ts` reads every note, newest first, and writes them out as plain Markdown, `## November 2026` for a month and `### 30 November: v0.1.0` for an entry, so search, the `.md` and llms-full.txt read the page whole. A note may hold snippets of its own (`{{install}}`): `expandSnippets` fills a snippet's in turn. `releaseTimeline.ts` reads the months and the entries' dates from those headings and fails the build on one that breaks the pattern, and `ReleaseNotes.tsx` draws the page with the docs' `PageHeader` and `MarkdownBody`, as `MarkdownPage` would, with the timeline in place of the plain body. What goes in an entry is in DOCS.md.

### Search: ⌘K

The search sits in the docs' header and opens on ⌘K or Ctrl K. It's built on `ui/CommandPalette/`, on Base UI's dialog and autocomplete. Results are on the left, and a preview of the highlighted section is beside them. On a phone, where the preview has no room, it opens instead in the panel the page list opens in, filling the screen below the header (`ui/BarPanel/`), a cross at the field's end to close it. Moving through results previews each one without leaving the page.

- **The index is built from the same Markdown.** `CmdK/searchIndex/searchSections.ts` cuts every page into sections: its opening, then one per heading, each with its blocks reduced to text and code. That's served as `/docs/search.json` at build time. The index can't drift from the pages, and it needs no search service.
- **It loads before it's needed.** `useSearchIndex` fetches the index and builds a MiniSearch engine once the page goes idle, or at once if the search opens first. The engine weights headings over page titles over body text, matches prefixes, and allows fuzzy matches on longer words. The first open waits on nothing, and every keystroke searches in memory.
- **The preview draws from the index** (`CmdK/Preview/`), with the query's words marked (`CmdK/match/`). Showing a section costs no request.
- **Budgets.** Opening, searching and previewing each have a budget of 50ms, held by `tests/e2e/docs/cmdK/speed.spec.ts`.

### Served as Markdown

Every page is also served as Markdown at `/docs/<slug>.md`. That's a rewrite in `next.config.ts` to `/docs-markdown/<slug>`, since a route segment can't end in `.md`. `/llms.txt` lists every page with its lead, and `/llms-full.txt` holds every page at once. All of it is prerendered, from the same source as the pages.

## 2D figures and feature mocks

### Mocks: `ui/mock/`

The feature visuals are the apps you'd see each capability in, every part real: your app's chat, a cloud console beside your editor, JAC's console, and your admin dashboard.

| Piece | Use |
| --- | --- |
| `MockWindow` | An app window: its title bar (`MockWindowBar`: `MockTrafficLights` and an address pill) over the body, on the canvas or, as a terminal, in the inverse. |
| `MockApp` | An app's layout: its sidebar beside the page it has open. Measures itself, so what's in it shows more once there is room, and is positioned, for a cursor laid over it. |
| `MockToolbar` | The bar across the top of a page: its title and controls, ruled off. |
| `MockTableHead` | The labels over a table's columns, in small mono type. |
| `MockChip` | A status pill ("Working", "Done"): neutral, or sage while active. |
| `MockSidebar` | An app's sidebar: brand and pages, icons only until its container is wide enough for their names. |
| `MockCursor` | A pointer that travels about a mock, presses, and can carry a name tag. |
| `useTargetPoint` | Where an element marked `data-target` sits in a mock, for the cursor to travel to, measured from layout so it holds at any width. |

The style rules the mocks follow:

- **Real apps, real words.** Each mock is the app the feature lives in, with real content: the question, the steps, the code, the calls and their costs. Agents are named, with their model's mark on a tile tinted in its colour.
- **A cursor shows the feature.** Where a feature is something you'd open or inspect (a step's event, a tool call's result, a run's log), a cursor goes there and opens it.
- **Sage means at work.** Running steps, active chips and lit tools are `color.accent` (or `accentSoft` behind it); everything else is ink and line tokens.
- **Flat surfaces.** `color.canvas` and `color.surface` fills, `color.line` hairlines, `shadow.card` at most.

### The features section: `marketing/Features/`

A 2×2 grid of `FeatureCard`s under a large centred heading. Each card's visual rises out of the card's top edge and sinks into a fade at its bottom (a fixed 380px stage).

| Card | Visual | Lives in |
| --- | --- | --- |
| Every step, ready to render | Your app's chat: the agent's steps stream in, then a cursor opens a step's `RunEvent` | `Features/events/ResearchChatViz.tsx` |
| Execute tools locally, from anywhere | A cloud console's logs as the call goes out and back, beside an editor where the agent's caret makes the edit | `Features/bridge/ToolBridgeViz.tsx` |
| The tools every agent needs | JAC's console: a run's hosted tool calls, billed to one key, a cursor opening each one's result | `Features/hostedTools/ToolCallsConsole.tsx` |
| Tokens and cost on every run | Your admin's usage page: spend by model, the run landing, a cursor opening its log | `Features/usage/UsageAdminViz.tsx` |

Each card's folder holds what it shows, one file per part a visitor can point at (the console's sidebar, a log line, the run log drawer), with its sample data beside it; a part with parts of its own is a folder named for it (`bridge/CloudConsole/ServiceLogs/`); `agents/` and `sites/` hold what more than one card draws. The visuals play on a timer while on screen (`useTicker` in `ui/motion/`) and hold their finished state when motion is reduced. Code in them is highlighted on the server, as the quick start's is.

### Other figure tooling

| Tool | What | Used by |
| --- | --- | --- |
| `ui/CardStack/` | A deck whose front card is readable and the rest peek out above it | The quick start |
| `ui/SequenceDiagram/` | Who talks to whom: lanes with dashed lifelines, each message a card on a rung between two | The docs' tool call flows |

## Glossary

One name per idea, so a name says what something is. Use these; when touching code that uses another word for one of them, rename it.

| Term | Means | Not |
| --- | --- | --- |
| `Vec3`, `Quat`, `Mat3` | A point or direction; an orientation as a unit quaternion; a 3 by 3 matrix row by row. From `ui/graphics/vector`, `quaternion`, `mat3`. | `V3`, `Q`, local copies |
| solid | A shape as a signed distance function (`Sdf`). | shape, model |
| piece | One solid on a stage, with its pose over time (`StagePiece`, meshed `ScenePiece`). | object, item |
| pose | Where a piece is at a moment: position, turn, scale (`Pose`; a scene's moves return a `ScenePose`). | placement, transform |
| turn | A rotation, as a quaternion, or an angle about one axis (`yaw` about the vertical). | spin (a turning speed), rotation |
| frame | Two meanings, kept apart by context: one sample of a baked or simulated motion (`Frame`), or the box the camera frames on the page. | |
| bleed | How far a canvas reaches past its frame, as shares of it (`StageBleed`). | spill, overflow |
| share | A fraction of a box, 0 to 1 (`share()`, `FramePoint`). | percent, ratio |
| figure | A picture the page shows, drawn in 3D or 2D (`HeroAgentsFigure`, `FigureSection`). | model (a model is an AI model here) |
| job, beat | An agent's job as its name tag plays it, and one step of that (`agentJobs`, `JobBeat`). | relay, script |
| body sphere | One sphere of a physics body (`BodySphere`). | ball (the rubber ball, or a jack's ball ends) |
| landing, fall | A jack's simulated drop before it is fitted to the scene (`Landing`), and after (`Fall`). | drop (the whole opening) |
| finish | How a material takes the light (`Finish`), chosen per colour scheme (`SchemeFinish`). | material (the three.js object) |
| track | Where every piece is on screen, for annotations (`StageTrack`); a baked track is recorded motion (`BakedTrack`). | |

## Styling reference

StyleX is the only styling channel: no Tailwind, CSS modules, inline styles or class strings. Tokens live in `ui/tokens/*.stylex.ts`; components never use a raw colour, size or duration where a token exists.

The primitives own the styles. `Box` takes every token-driven style as a prop (spacing, `fill`, `border`, `ruled`, `radius`, `shadow`, position, sizes), and `Stack`, `Text`, `Heading`, `Tile` and `VisuallyHidden` are each a `Box` with props of their own, so a feature component is primitives and props. No component holds a `stylex.create`, the primitives included: a component's styles sit in its sibling `Name.styles.ts`, one `styles` export grouping `base` and a map per variant prop (`styles.size`), and for a feature component they're only the little the primitives don't cover (a keyframe, a container-query display, a one-off measure).

| Token file | Holds |
| --- | --- |
| `color` | Semantic roles: `ink`, `inkMuted`, `inkSubtle`, `canvas`, `surface`, `line`, `accent`, `accentSoft`, `accentInk`, `inverse`, `inverseInk`, and the figure roles above. Each has a dark-page value. |
| `space`, `radius`, `typography`, `layout` | Spacing, corners, type scale, page widths and the top bar's height. |
| `media`, `container` | Breakpoints and container queries (`defineConsts`). |
| `motion` | Durations and easings, mirrored for JS in `ui/motion/transition.ts`. |
| `shadow` | `card`, `float`. |
| `layer` | Stacking: annotations under the header. |

Text tokens (`ink`, `inkMuted`, `inkSubtle`) hold 4.5:1 contrast against `canvas`, `surface` and `surfaceRaised` in both schemes, so small text passes WCAG AA wherever it sits.

Two deliberate exceptions, each confined to one file: `ShimmerText` animates a background position (a shimmer has to move through the letters), and the stage's canvas styles are dynamic StyleX functions sized from its bleed.

## Tests

| Suite | Runs | Checks |
| --- | --- | --- |
| `tests/rules/` | `bun run test:rules`, in a fraction of a second | The AGENTS.md rules, read from the source with the TypeScript compiler: one export and one component or class per file, named exactly for it (PascalCase or camelCase, and folders to match); no barrels; no styles in a component but its sibling `Name.styles.ts`; files under 300 lines; no divider comments; JSDoc for module comments; dependency direction, `@/` imports only, no reaching into another module's components, nothing dead; bare elements nested at most 2 deep, at most 6 per component; no copy, `className`/`style` or raw colours in components; `"use client"` only at boundaries, never on routes or sections. |
| `tests/e2e/` | `bun run test:e2e`: builds, serves the production build on :3100, drives the local Chrome | 3D first draw and meshing within budget, no long task over budget at load, a stage below the fold not built until approached; resizing never paints a stage blank; a steady frame rate (skipped on a software renderer); every section renders in order with no console errors or failed requests; the FAQ's structured data; the 404; axe in light and dark; Lighthouse scores for the home page. |
| `tests/visual/` | `bun run test:visual`: builds, serves the production build, drives the local Chrome | Every part of the home page and the 404, in light and dark, at desktop and phone widths, with motion reduced, against its screenshot in `tests/visual/snapshots/` (one set per platform). After a deliberate change, rerun with `--update-snapshots=all` and look over the new screenshots before keeping them: a plain `--update-snapshots` rewrites only those that fail, so a small change within the 0.2% tolerance would keep its old screenshot. |

Budgets live in `tests/e2e/budgets.ts`. Lighthouse can't score a page served with a 404 status, so the 404's accessibility is left to axe.
