# Architecture

How the JAC marketing site is put together: what it is for, how the code is laid out, and the tooling behind its figures (the 3D jacks, and the 2D product mocks). For the rules every change follows (layering, StyleX, Motion), see [AGENTS.md](AGENTS.md); this file is the map, that one is the law.

## Purpose

The site markets **JAC**, an agent SDK for any provider: a library developers import to give agents tools, run them on any model, and stream every step to their UI as events. It is not an agent product. The site's job is to say that in seconds and then show it: a hero where three toy jacks are agents at work, a quick start, the models it runs on, and the features, each with a live visual.

## Stack

| Concern | Tool |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19 |
| Language, runtime | TypeScript, Bun (`bun` / `bunx` only) |
| Styling | StyleX, compiled by the Rust/SWC plugin (no Babel) |
| Animation | Motion (`LazyMotion strict`, `m.*` components) |
| 3D | three.js 0.180, with solids modelled as signed distance functions and meshed in house |
| Code highlighting | Shiki, server only |
| Icons | lucide-react; simple-icons for model marks, server only |

```bash
bun run dev        # localhost:3000
bun run check      # tsc + eslint
bun run test       # rules tests, then the production build's e2e suite (see "Tests")
bun run test:visual # the production build's parts against their screenshots
bun run build
bun run bake:drop  # re-simulate the hero's jack drop (see "Baked physics")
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
    annotate/     Labels laid over a figure: top layer, pinned, name tag, ticker tag, shimmer text.
    mock/         Product mocks, in parts: window, app layout, toolbar, table head, status chip, sidebar, cursor.
    seo/          Structured data.
    CardStack/ SequenceDiagram/ code/ Tabs/ Disclosure/ motion/ icons/ fonts/ global/
scripts/        Offline tools, never shipped: a rigid-body solver (physics/) and the drop bake (floorDrop/).
tests/          rules/ (architecture, read from the source, a folder per AGENTS.md rule), e2e/ (the production build in Chrome, a folder per surface or concern: stage/ marketing/ site/ docs/ audits/) and visual/ (its parts against their screenshots).
```

Imports point one way, `app → feature modules → ui`, and ESLint and the rules tests enforce it. A feature module may read another's model (marketing reads billing's prices), never its components: only `ui/`'s components are shared. Anything with meaning on the site lives in its feature module; `ui/` holds whole kits that know nothing of the site (see AGENTS.md, "Where code goes").

### The pages

**Home** (`app/(marketing)/page.tsx`), top to bottom: Hero, Quickstart, Models, Features, Pricing, CTA, FAQ. The FAQ is also published as a schema.org `FAQPage` for search.

**404** (`app/not-found.tsx`): "We dropped the ball", beside the jacks and a ball that drops in, bounces, and goes flat.

## 3D figures

Every 3D figure (the hero, the 404, the live logo in the header and footer) runs on one pipeline: model a solid as a signed distance function, mesh it once, and hand the meshes to a stage that poses, lights and draws them with three.js.

### 1. Solids: `ui/graphics/sdf/`

| File | What it does |
| --- | --- |
| `Sdf.ts` | The `Sdf` type: a solid as its signed distance function. |
| `shapes/` | Distance functions, one per file: sphere, torus, round cone. |
| `operations/` | One per file: translate, rotate (about y, about z, by a matrix), smooth union, smooth subtract, bounded. |
| `meshSdf.ts` | Meshes a distance function into triangles (surface nets) with smooth normals. |
| `restOnFloor.ts` | Finds the turn and lift that set a solid down on three of its rounded ends, as a tossed jack lands. |

The JAC mark's jack is built this way in `site/Logo/mark/jackMarkSolid.ts` (six arms filleted into a hub), with `jackMarkResting.ts` setting it down on three ends.

### 2. The stage: `ui/graphics/SolidStage/`

`SolidStage` (`SolidStage.tsx`) is the React leaf. It takes **pieces** (a solid, a pose over time, a tone, an optional finish, shadow, drag mode, morph and screen anchors) and a **view** (camera position, target, field of view), and draws on a `StageCanvas`. A stage builds only once it comes within a screen of the viewport, so one far down the page costs nothing at load; three.js loads in its own chunk, and `meshPieces.ts` meshes one solid per task so the page keeps painting while it does. The render loop runs only while the canvas is on screen; with reduced motion it draws one still frame at `stillAt`. Each stage leaves `performance` marks (`solid-stage:shown`, `solid-stage:mesh`) that the e2e tests read.

`StageRunner` (`StageRunner.ts`) owns a stage's life on the page: it builds it on approach, runs the loop while on screen, fits it on resize and recolours it when the scheme changes. `SolidStage` only creates and disposes the runner, reading its callbacks through `useEffectEvent` so new ones never rebuild the stage. The `Stage` class (`Stage.ts`) builds the scene from parts grouped by concern:

| Part | How |
| --- | --- |
| Renderer | `WebGLRenderer` with alpha (the page shows through), antialiasing, `NeutralToneMapping`, pixel ratio capped at 2. |
| Reflections | A `RoomEnvironment` prefiltered with `PMREMGenerator`: soft studio light for glossy and metal finishes. |
| Lights | `lighting/StageLights.ts`: a key light from above, front and left, which casts shadows; a rim light from behind, coloured by the lead finish (JAC's sage for the black plastic); a hemisphere bounce from the floor on dark pages. |
| Floor | `floor/FloorShadow.ts`: on a light page an unseen `ShadowMaterial` that only darkens where shadows fall; on a dark page a matte lit pool fading out at its edges. VSM shadow maps for soft shadows. The floor fades toward the canvas edges so it never meets a border in a line. |
| Contact shadows | `floor/ContactShadows.ts`: a soft dark disc under each piece that rests on the floor, tracking it as it moves. |
| Materials, geometry | `materials/FinishMaterials.ts` makes one material per finish in use and `materials/PiecePaint.ts` dresses each piece in one; `PieceGeometries.ts` makes one geometry per solid, and its own for a piece that changes shape. The stage sets each mesh to its piece's pose every frame. |
| Resize | Fits the drawing buffer only when the canvas's size changes, and redraws the last frame in the same callback: resizing a WebGL buffer clears it, and a cleared canvas left for the browser to paint flickers. |
| Bleed | Optionally the canvas reaches past its frame (`setViewOffset` plus a CSS mask), so things falling or rolling in fade in instead of crossing a border. |
| Morph | A piece can carry a second shape as a morph target (the 404's ball going flat, from `site/floorScene/deflate.ts`). |
| Pointer | `pointer/StagePointer.ts` puts the pointer parts together. `PieceDrag`: a mouse turns the piece under it, freely or only about the vertical for pieces resting on the floor, or hands the drag to a piece's own pull. |
| Hover and tracking | `pointer/piecePicker.ts` and `pointer/PieceHover.ts` find the piece under the pointer (tap to pick on touch); `tracking/trackPieces.ts` reports where each piece and its anchors are on screen, through `onTrack`, so HTML labels can follow them. |
| Floor pulses | `floor/FloorPulses.ts`: a pool of light that swells under a piece, as when an agent starts a step. |

Pieces can also play a **baked track** (`motion/sampleTrack.ts`): motion recorded from a simulation, sampled by time.

### 3. Finishes: `ui/graphics/SolidStage/materials/finishes.ts`

A finish is a `MeshPhysicalMaterial` setting, plus optionally a procedural surface painted in the solid's own space (`paintSurface.ts`, a shader patch with simplex noise: grain, rust, chipped paint, speckle) and its own rim-light colour.

| Finish | Look | Used by |
| --- | --- | --- |
| `smoked-plastic` | Black plastic cast a little clear, thin-film rainbow, sage rim | Hero, front jack |
| `chrome` | Polished chrome plate | Hero, back left |
| `black-plastic-sage` | Black lacquered plastic, sage rim | Hero, back right; 404; logo (light page) |
| `gloss` | Lacquered gloss in the tone's colour | Logo (dark page); the stage's default |
| `cast-iron`, `cast-iron-lit` | Pitted old iron (the lit one for dark pages) | 404 |
| `chipped-paint` | Enamel chipped back to metal | 404 |
| `sage-rubber` | Satin sage rubber with a moulded seam | The ball |

Colours come from tokens, never from the figure code: `color.figure` (the jacks' body), `color.figureAccent` (the ball), `color.accentGlow` (the rim), `color.figureFloor` (the floor). The stage reads them live, so the scene follows the page's light or dark scheme.

### 4. The floor scene: `site/floorScene/`

The hero and the 404 share one scene: three jacks close together and a sage rubber ball in front.

- `floorSceneLayout.ts` fixes where everything rests, the camera (a long lens from low and left), gravity, and the canvas bleed.
- `jacks/` and `ball/` build the pieces: a jack resting or dropped, the ball rolling in or dropped. `BallFlight` works the drop through landing by landing. `floorScene.ts` puts them together. The hero opens with the jacks dropped from above (the baked drop) as the ball rolls in from the right and settles with its seam low across its front. The 404 drops the ball instead, which bounces, rolls, and slowly goes flat.

### The models section: `marketing/Models/`

Each model provider's mark as a die-cut sticker (`ProviderStage/stickers/`), tossed onto the hero's floor seen through the hero's camera (`ProviderStage/desk/deskCamera.ts`). Pointing at a sticker names its model in the heading's lead (`NamedModelProvider`, read with `useNamedModel`); clicking one presses it down and keeps its tag up; a fingertip slides one about, nudging the others aside. `DeskStickers` (`ProviderStage/desk/DeskStickers.ts`) owns the stickers and their `SceneClock`, which replaces a piece's move from a moment on: a press picks one up, a drag slides it, and the one let go becomes a `ShovedSticker` that anything slid into it pushes aside. The marks and their colours come from `marketing/providers/`.

### 5. Baked physics: `scripts/`

Offline, never shipped. `scripts/physics/` is a small sequential-impulse rigid-body solver over clusters of spheres: `SphereWorld.step` applies gravity, finds contacts, wakes bodies a hit disturbs, solves, integrates, separates and settles, each a named phase. `bakeFloorDrop.ts` (`bun run bake:drop`) is two lines: `chooseDrops()` then `floorDropSource()`. The pipeline in `scripts/floorDrop/`:

| Step | Module |
| --- | --- |
| Settings | `bakeConfig.ts`: every tunable, named, with its unit. |
| Simulate | `simulateLanding.ts`: one jack dropped alone from a seeded start, until it rests: a `Landing`. |
| Check the landing | `landingRules.ts`: settles in time, rests on three ends, stays near where it lands, rests as the scene's jacks do. |
| Fit | `fitToScene.ts`: turns and slides the whole fall to rest on its place in the scene (`matchRest.ts` finds the turn by the jack's symmetry): a `Fall`. |
| Check the fall | `fallRules.ts`: starts out of sight, misses the waiting ball. |
| Choose | `chooseDrops.ts`: for each jack the first seed whose fall keeps clear of the others and of the ball rolling in. |
| Write | `floorDropSource.ts`: the falls as `site/floorScene/floorDrop.ts`. |

`tests/rules/structure/bakedDrop.test.ts` re-bakes and fails if the committed file is stale.

### 6. Labels over the 3D: `ui/annotate/` and the hero's agents

HTML, not WebGL, so text stays crisp and accessible.

- `TopLayer` draws a figure's annotations in a layer above the page's content and under the sticky header, inside `<main>` so assistive tech finds them in a landmark.
- `Pinned` places something at a point given as shares of the frame, which is what `onTrack` reports.
- `NameTag` is the small mono tag; `TickerTag` is a name tag whose line rolls up and out like a ticker when it changes, lit and shimmering while at work; `ShimmerText` sweeps a band of light across a label at work.
- `pieceBounds` (`SolidStage/tracking/`) gives the box round a tracked piece, for hanging a tag from its corner.

The hero (`marketing/Hero/AgentsFigure/`) uses these: each jack is an agent (research, design, coding, from `marketing/Hero/AgentsFigure/sampleAgents.ts`). Hovering a jack plays its job on its own tag (`AgentJobTag`, which turns each `JobBeat` into a `TickerTag` line), one streamed step at a time, from its user's message to the outcome, while a pool of light swells under it.

## Docs

Each page is plain Markdown in its own folder, under its group's, as the sidebar lists it: Your tools is `src/docs/Tools/YourTools/yourTools.md`, beside `YourTools.tsx`, which draws it with `MarkdownPage`, and anything only that page uses. Pages are laid out like docs.x.ai's: the page list on the left, a reading column, and the page's headings on the right. `catalog/docsNav.ts` lists them by group, in sidebar order; a slug names the URL (`/docs/streaming-events`), and with its group, the folder and file (`Agents/StreamingEvents/streamingEvents.md`). A rules test fails if a listed page is missing its folder, its Markdown or its component.

Writing a page:

- It opens with its `# Title`, then one paragraph, its lead, which is also its search description and its line in `llms.txt`. Sections are `##`, sub-sections `###`; both appear under "On this page".
- A code block's info string is its language (`python`, `typescript`, `bash`, `json` or `text`; see `md/codeSample.ts`), then an optional tab label (```` ```bash .env ````), then `for=python` or `for=typescript` for a shell command that belongs to one SDK language, which then wears that language's tab and logo (```` ```bash Python for=python ````). Code blocks with nothing between them share one card, a tab each. Every card follows the reader's language: pick TypeScript in one and the rest switch, on this page and the next, since the choice is held in the docs layout (`md/primitives/CodeGroup/codeLanguage/CodeLanguageProvider`).
- Callouts use GitHub's alerts: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`.
- A placeholder on a line of its own pulls in shared code, so pages and the site never drift: `{{install}}` and `{{quickstart:define}}`, `{{quickstart:run}}` from the site's quick start (and `{{quickstart:file}}`, the two as one file to paste and run, on the Tools page), `{{first-request}}` (the agent with no tools, also the overview's hero), `{{hosted-tools}}`, `{{pricing}}` and one tool's `{{price:search}}` from billing, `{{providers}}` from the models section, `{{faq}}` from the site's FAQ, and `{{flow:your-tools}}` and `{{flow:client-tools}}`, how a call to each runs: a `flow` block the docs draw as a sequence diagram (`md/primitives/ToolCallFlow/`), its flow kept in the page's folder (`Tools/YourTools/yourToolsFlow.ts`) and named in `catalog/toolCallFlows.ts`, written out as text in the Markdown. Each snippet lives with the page that owns it (`GetStarted/Pricing/pricingTable.ts`), or in `md/snippets/` when several pages share it. A `text` code block (```text Output) is a tool's output, shown as written.
- A page's header can offer an action, set on its entry in `catalog/docsNav.ts` (`action: "apiKey"` is the Quickstart's "Get API key").
- Anything the docs don't draw (raw HTML, a plain quote, a nested list, another language) throws, and fails the build.

The overview (`/docs`) is the one designed page, after docs.x.ai's: a hero whose tabs switch its code between an agent (the first request, with no tools), its events and its tools, the hosted tools' cards, and every page by group (`GetStarted/Overview/`: `Hero/`, `HostedTools/`, `Explore/`). Its code rises out of warm panels and runs off their foot, as the site's quick start does (`Hero/RisingCodePanel/`). Its Markdown, `overview.md`, carries the same substance for "View as Markdown" and LLMs.

Every page is served as Markdown at `/docs/<slug>.md` (a rewrite in `next.config.ts` to `/docs-markdown/<slug>`), copied by "Copy for LLM", and listed in `/llms.txt`, with every page at once in `/llms-full.txt`.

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
| Hosted agents, local execution | A cloud console's logs as the call goes out and back, beside an editor where the agent's caret makes the edit | `Features/bridge/ToolBridgeViz.tsx` |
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

The primitives own the styles. `Box` takes every token-driven style as a prop (spacing, `fill`, `border`, `ruled`, `radius`, `shadow`, position, sizes), and `Stack`, `Text`, `Heading`, `Tile` and `VisuallyHidden` are each a `Box` with props of their own, so a feature component is primitives and props, with no `stylex.create`. The little the primitives don't cover (a keyframe, a container-query display, a one-off measure) sits in the component's sibling `Name.styles.ts`.

| Token file | Holds |
| --- | --- |
| `color` | Semantic roles: `ink`, `inkMuted`, `inkSubtle`, `canvas`, `surface`, `line`, `accent`, `accentSoft`, `accentInk`, `inverse`, `inverseInk`, and the figure roles above. Each has a dark-page value. |
| `space`, `radius`, `typography`, `layout` | Spacing, corners, type scale, page widths. |
| `media`, `container` | Breakpoints and container queries (`defineConsts`). |
| `motion` | Durations and easings, mirrored for JS in `ui/motion/transition.ts`. |
| `shadow` | `card`, `float`. |
| `layer` | Stacking: annotations under the header. |

Text tokens (`ink`, `inkMuted`, `inkSubtle`) hold 4.5:1 contrast against `canvas`, `surface` and `surfaceRaised` in both schemes, so small text passes WCAG AA wherever it sits.

Two deliberate exceptions, each confined to one file: `ShimmerText` animates a background position (a shimmer has to move through the letters), and the stage's canvas styles are dynamic StyleX functions sized from its bleed.

## Tests

| Suite | Runs | Checks |
| --- | --- | --- |
| `tests/rules/` | `bun run test:rules`, in a fraction of a second | The AGENTS.md rules, read from the source with the TypeScript compiler: one export and one component or class per file, named exactly for it (PascalCase or camelCase, and folders to match); no barrels; no styles in feature components but their sibling `Name.styles.ts`; files under 300 lines; no divider comments; JSDoc for module comments; dependency direction, `@/` imports only, no reaching into another module's components, nothing dead; bare elements nested at most 2 deep, at most 6 per component; no copy, `className`/`style` or raw colours in components; `"use client"` only at boundaries, never on routes or sections. |
| `tests/e2e/` | `bun run test:e2e`: builds, serves the production build on :3100, drives the local Chrome | 3D first draw and meshing within budget, no long task over budget at load, a stage below the fold not built until approached; resizing never paints a stage blank; a steady frame rate (skipped on a software renderer); every section renders in order with no console errors or failed requests; the FAQ's structured data; the 404; axe in light and dark; Lighthouse scores for the home page. |
| `tests/visual/` | `bun run test:visual`: builds, serves the production build, drives the local Chrome | Every part of the home page and the 404, in light and dark, at desktop and phone widths, with motion reduced, against its screenshot in `tests/visual/snapshots/` (one set per platform). After a deliberate change, rerun with `--update-snapshots=all` and look over the new screenshots before keeping them: a plain `--update-snapshots` rewrites only those that fail, so a small change within the 0.2% tolerance would keep its old screenshot. |

Budgets live in `tests/e2e/budgets.ts`. Lighthouse can't score a page served with a 404 status, so the 404's accessibility is left to axe.
