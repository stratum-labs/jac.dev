# Docs

The standard for what the docs at `/docs` say and how they're shaped: when something earns a group, a page or a section, what order a page's sections come in, and how a page is written. Follow it so that as the SDK grows, every page still reads as though one person wrote them all. [ARCHITECTURE.md](ARCHITECTURE.md#docs) covers how the docs are built and why; [AGENTS.md](AGENTS.md) covers the code.

## Who the docs are for

Developers building with JAC. They arrive from search, from a link in another page, from the quick start, or through an LLM reading `/llms-full.txt`, so every page has to make sense to someone who lands on it cold, and every section to someone who lands on its heading from ⌘K.

The docs follow the reading patterns of docs.x.ai: a page list on the left, one reading column, the page's headings on the right, short sections that each answer one thing, and samples that show what comes back as well as what goes in.

The voice is the site's: JAC is a lightweight agent SDK that lets you plug in any provider. Say what JAC does. Never compare it to other SDKs or say they lock you in, and don't call it a Python SDK or describe it as a loop.

The docs describe the SDK as it will ship, and the SDK catches up before each release. Where a page and `grit-sdk` differ, assume it's deliberate and ask the SDK's owner before changing either.

## Groups, pages, sections

The sidebar has three levels, and each answers a different kind of question.

| Level | In the source | Answers |
| --- | --- | --- |
| Group | An entry in `catalog/docsNav.ts`, a PascalCase folder under `src/docs/` | One kind of question a reader brings |
| Page | A slug in its group, a folder with its Markdown and component | One thing the SDK names, or one job developers search for by name |
| Section | A `##` heading, listed under "On this page" and found by ⌘K | One question about that thing |

### The groups

| Group | The reader is asking | Pages |
| --- | --- | --- |
| Get started | Can I get this running, on what, what does it cost, and what's new? | Overview, Quickstart, Providers, Pricing, Release notes |
| Agents | How do I define an agent, run it, and show and keep what it does? | Agents, Runs, Streaming events, UI labels, Usage and cost, Transcripts |
| Tools | What can my agent do, and where does that run? | Tools, Your tools, Client tools, Search Web, Fetch URL, Watch YouTube |
| Reference | What exactly is it called, and what does it take? Looked up, not read. | Python reference, TypeScript, Errors, FAQ, REST API |

Groups follow the reader's path: get it running, build with it, extend it, look things up. Reference stays last.

**A new group** is for a new surface a developer works with as a whole, not a feature of agents or tools: the REST API once it has endpoints to document, a dashboard, deployments. It starts with at least three pages, all answering a question no existing group's name covers, and it goes where it falls on the reader's path. One page is never a group: it goes in the closest one.

What doesn't get a group:

- A new hosted tool is a page in Tools.
- A new SDK language is a page in Reference.
- A new event kind is a row in Streaming events.

### When a topic gets its own page

A topic gets a page when all three hold:

- **It has a name.** The SDK names it (a class like `Agent` or `Run`, a hosted tool, a family of events) or developers search for it by name (transcripts, usage and cost).
- **It's worth landing on.** A reader would arrive on it straight from search or a link and want just that.
- **It has enough to say.** At least two or three sections of its own.

Otherwise it's a section on the page that owns the concept it belongs to. An aside to a feature folds into that feature's section rather than standing alone. For example, the run's context (`RunContext`) is explained in Client tools' "Answer it", where it matters, and Thinking sits under "Render each step".

Some things always get a page:

- Every hosted tool, built on the hosted-tool template below.
- Every SDK language, in Reference.

The longest pages today run to about 1,400 words. A page that grows well past that is usually two topics: split it where a reader would want to land.

In a group, the page named for the group comes first and introduces it (Agents, Tools). The rest follow from the most read to the least.

### When a question gets its own section

- **A `##` answers one question.** Its heading has to stand alone, because ⌘K lists it as a result of its own, under only "Group › Page", and "On this page" lists it with no other context.
- **A `###` is for variants or consequences of the section above it.** Examples: "Images, audio and files" under "Messages", "When the tool fails" under "Answer it", and the steps under "Give an agent tools". There's no `####`: a section that needs one is two sections.
- **A section has at least a paragraph.** A single sentence belongs in its neighbour.
- **Each fact has one home.** It lives in the section of the page that owns the concept, and other pages link to that heading rather than repeating it. For example, the `finished` event's fields live on Streaming events. Usage and cost shows only the fields that hold usage, and links back for the rest.

## The order of a page's sections

Every page runs from the shortest working thing to the edges:

1. **The lead.**
2. **The shortest working thing:** a sample that runs ("Define an agent", "Start a run", "Write a tool", "Add it"). Where who-calls-whom matters more than the code, "How a call runs" comes first, with its diagram, and the sample follows.
3. **What it takes:** its fields or arguments, as a table.
4. **What you do with it:** tasks, most common first.
5. **Where it can go wrong:** failures and limits ("When the tool fails", "Time out", "When the run ends", "What it won't fetch").
6. **What it costs**, where it bills.
7. **What's next**, only on pages that start a path (Quickstart, Tools).

### Templates

**An onboarding page** (Quickstart) uses steps, one action each:

```
## Step 1: <imperative>        one action, its sample
## Step 2: <imperative>
## Step 3: <imperative>        ends with something the reader can see working
## What's next                 a link per page they'd go to next
```

**A group's first page** (Tools) introduces the group:

```
## <The kinds or parts>        a table: each one, where it runs, what it's for, linked to its page
## How <it> works              a numbered list, the order things happen in
## <Use it>                    steps from the first request to using it
## <Combine them / cost / failure>
## What's next
```

**A concept page** (the Agents group's pages): the lead defines the noun ("An agent is…", "A run is…"). It opens with the sample that makes one, then what it takes, then tasks, then edge cases.

**A kind of tool** (Your tools, Client tools):

```
## How a call runs             the flow diagram, {{flow:<name>}}
## Write a tool / Define one   the sample
## <Answer it>                 what your side does, where it has a part to play
## What a tool returns         a table
## <Failures, timeouts, shaping calls>
```

**A hosted tool:** every one uses these headings, in this order:

```
# <Tool name>
`ClassName` <gives an agent / reads> <what>. JAC runs it and bills each call to your API key.
## Add it                      its extra to install, if it needs one, then the agent with the tool, both languages
## What it takes               the tool's name as the model calls it, and its arguments
## Options                     only if it has any: Option | What it does | Default, then a sample
## Output                      what the model reads, in prose, then a `text Output` sample
## What it won't <verb> / When it can't <verb>    its limits and the result the model gets instead
## Its step                    its running and done labels, and its detail
## Price                       {{price:<id>}}
```

**Release notes** are one page, a timeline, newest first, after docs.x.ai's. They record what changed. What JAC is and does lives in the rest of the docs, so a note never maps them. Each note is its own file in `GetStarted/ReleaseNotes/notes/`, named as its title is: the version for a release (`v0.1.0.md`), the release's title in camelCase otherwise (`steerARun.md`):

```
# <D Month YYYY>: <What shipped>   its first line: the day it shipped, then its title
<body>                             a paragraph or two, a list or a table; no headings
```

The page groups the notes by month and draws each one's date on a rail beside it. Notes of the same day keep their files' alphabetical order. A first line that isn't a date and a title, or a heading in a body, fails the build.

There are two kinds of note:

- **A release of the SDK,** titled with its version ("v0.2.0"). It says what the release is for and whether it breaks anything. A breaking change gets its before and after, in both languages. Then come its highlights, a line each, each one linking to the section of the docs that owns it ("See [Client tools](/docs/client-tools#answer-it)").
- **A change to the hosted service,** which has no version: a new hosted tool, a price, a deprecation and its end-of-life date. It says what changed and what to do about it, then links to the docs.

The rules for every note:

- **One note per change a developer would act on.** A note never repeats the section it links to.
- **Code only for what the docs don't show yet.** Once a page covers it, the note's code is cut back to its highlight line.
- **Product facts come through snippets,** as on every page: `{{install}}`, `{{hosted-tools}}`, a `{{price:…}}`.
- **Titles are the version bump or the release's title:** "v0.1.0" for a release of the SDK, a name for anything else ("Steer a run", "Fetch URL"). Past tense isn't needed: the date says when.
- **Notes are never edited after the fact,** except to fix a mistake, or to cut code back once the docs cover it. A later change gets a later note.

**A reference page** is for looking things up:
- **A language's reference** (Python reference) opens with the full import line. A `##` groups names as the SDK does ("Agents and runs", "Tools", "Hosted tools"). Each exported name gets a `###`, one line on what it is, "See [its page]", and a `Field | Type | Default` table.
- **Errors** groups errors by when they happen ("Raised as you build", "Raised as a run starts", "Handed to the model"), each as an `Error | When` table.
- **A language that isn't the reference language** (TypeScript) gets: a NOTE if it's a preview, "Install", "Your first request", then "From Python to <language>".

### Every page today

Treat these as the standard. A new page of the same kind follows the closest one.

| Page | Sections, in order (`###` in brackets) |
| --- | --- |
| Overview | Your first request · Hosted tools · How a run works · Start here. A designed page: its Markdown carries the same substance for "View as Markdown" and LLMs |
| Quickstart | Step 1: Install the SDK · Step 2: Set your provider's key · Step 3: Make your first request · What's next |
| Providers | Pass a client · Swap providers · Where models run |
| Pricing | What bills · How a call bills · See what a run cost |
| Release notes | November 2026 (30 November: v0.1.0). A designed page: a timeline drawn from a file per note in notes/ |
| Agents | Define an agent · Fields · Reasoning effort · Cap how many turns a run takes · Add context without breaking the cache · Tools the model sees but can't run |
| Runs | Start a run · What a run takes · Messages (Images, audio and files; Video and other providers' parts; Links) · Read its events · Run ids · Steer a live run (When a message isn't taken) |
| Streaming events | Event kinds · A run, event by event · How a tool call streams · Send events to your app · Render each step (Thinking) · Client tools · The finished event (When the run ends) |
| UI labels | A tool's labels · What each event carries · Thinking · How a detail fills in (As the model writes the call; While the tool runs; When the tool returns) · Hosted tools' labels |
| Usage and cost | Record a run's usage · Bill your customers · Your tools' costs |
| Transcripts | What a transcript is · Keep the transcript · Change agents mid-conversation (What carries over) |
| Tools | Three kinds · How a call runs · Give an agent tools (Step 1: Create a JAC key; Step 2: Set it beside your provider's key; Step 3: Install the hosted tools; Step 4: Add tools to your agent) · Use them together · What it costs · When a tool fails · What's next |
| Your tools | How a call runs · Write a tool · What a tool returns · Describe it well |
| Client tools | How a call runs · Define one · Answer it (When the tool fails; Run on several servers) · Time out · Shape what goes out and comes back (Prepare a call; Finalize a result) |
| Search Web | Add it · What it takes · Options · Output · When it can't search · Its step · Price |
| Fetch URL | Add it · What it takes · Output · What it won't fetch · Its step · Price |
| Watch YouTube | Add it · What it takes · Output · When it can't watch · Its step · Price |
| Python reference | Agents and runs (Agent; ThinkingLabels; Run; RunContext; DuplicateRunError) · Tools (Tool; ToolLabels; ToolResult; ClientTool; PreparedCall) · Hosted tools (SearchWeb) |
| TypeScript | Install · Your first request · From Python to TypeScript |
| Errors | Raised as you build · Raised as a run starts · Handed to the model (When a hosted tool isn't installed) |
| FAQ | The site's FAQ, through `{{faq}}` |
| REST API | A NOTE that it's coming · Start with the SDK |

## Leads

The paragraph under the title is the page's lead, and it's also:
- the page's search description;
- its line in `llms.txt`;
- its meta description.

Release notes are the one page without a lead: the title opens straight onto the timeline, so `llms.txt` lists the page by its title alone and its meta description is the site's.

So it has to stand alone:

- **Length:** one paragraph of one or two sentences, about 40 words at most.
- **No links.** Code names in backticks are fine.
- **How it opens depends on the page:**
  - A concept page defines the noun first, then says what you do with it: "A run is one go of an agent at a conversation: …"
  - A task page says what you'll do: "Install JAC, set your provider's key, and make your first request."
  - A hosted tool uses the fixed pattern: "`SearchWeb` gives an agent ranked results from across the web. JAC runs it and bills each call to your API key."

## Headings

- **Style:** sentence case, except a hosted tool's name (Search Web, Fetch URL, Watch YouTube), with no closing punctuation, no questions and no code formatting. Keep them short, six words or fewer where possible.
- **A task is an imperative:** Define an agent, Start a run, Write a tool, Answer it, Add it, Swap providers, Keep the transcript, Record a run's usage, Bill your customers.
- **Something to look up is a noun phrase:** Fields, Event kinds, Messages, Options, Output, Price. Or a "What…" phrase for what something takes, returns or carries: What it takes, What a run takes, What a tool returns, What carries over.
- **A condition starts with "When":** When the tool fails, When the run ends, When it can't watch.
- **"Step N: <imperative>"** is only for steps whose order is the point.
- **A heading is also its anchor** (`#answer-it`; an apostrophe becomes a hyphen, so "When it can't search" is `#when-it-can-t-search`), and other pages link to it. Before renaming one, search `src/docs` for links to it. The docs e2e test fails on any link to an anchor that's gone.

## Writing

- **Grammar:** second person, present tense, active voice. Say what happens ("the run streams a `tool_call` event"), not what will.
- **Spelling:** British, as the rest of the site: labelled, behaviour, colour.
- **Code names:** name things as the SDK does, in code font: `Run`, `tool_call`, `user_id`. Prose uses Python's names. The TypeScript tab shows camel case, and Streaming events says so once.
- **The three kinds of tool** are always **your tools**, **client tools** and **hosted tools**.
- **What a tool of yours runs** is its **function**, passed as `server`, never a "handler": the function is part of the tool, and the SDK calls it.
- **Keys:** hosted tools bill to **your API key** (the **JAC key** where it sits beside another), and your provider bills to **your provider's key**.
- **Links:** link the first mention of a concept another page owns, to its heading: `[client tools](/docs/client-tools#answer-it)`. Links between pages are `/docs/<slug>`, with an `#anchor` where one fits.
- **Promises:** promise nothing that isn't shipped except in a NOTE ("coming soon", "a preview").
- **Product facts are never typed into a page:** prices, install commands, the provider list, the FAQ. They come in through placeholders (below), so the docs and the home page can't disagree.

## Code samples

- **Both languages, always:** Python, then TypeScript, with nothing between them so they share one card. That's the order `site/sdkLanguages.ts` sets. A shell command that belongs to one language says so with `for=`.
- **Imports:** a concept's first sample carries the imports needed to paste and run it ("Start a run", "Run ids"). Later samples of the same thing may leave them out.
- **Provider:** samples run on OpenRouter, with the model `anthropic/claude-opus-5.5` and the key `OPENROUTER_API_KEY`. Other providers appear only on Providers.
- **Focus:** a sample shows the one thing its section is about, with realistic names (`look_up_order`, `conversation_id`), never `foo`.
- **Comments** mark only what the reader supplies (`# your table's id`).
- **What comes back** is shown as the app receives it:
  - `json Events` for a stream: raw JSON, one event per line, long values cut short with `…`, and the first and last turns standing in for the rest.
  - `json Result` or `json Arguments` for a payload.
  - `text Output` for what a tool hands the model.
- **Code a page shares with the site, or with other pages,** is a placeholder, never pasted: the install, the first request, the quick start's steps.

## Tables, lists, callouts, diagrams

- **Tables** are for comparing items on the same attributes.
  - The first column is the name, in code font where it's code.
  - Headers follow the existing ones: `Field | What it's for`, `Option | What it does | Default`, `Error | When`, `Field | Type | Default`.
  - Cells are fragments, with no closing full stop.
- **Numbered lists** are for a sequence ("How a call runs" on Tools).
- **Bulleted lists** are for options, or for links. A link item reads "[Page](/docs/slug): what it gives you."
- **Callouts** support the main point, never carry it:
  - NOTE for scope or a preview.
  - WARNING for a mistake that loses data or money, or counts something twice.
  - TIP rarely.
  - At most one per section, rarely more than two per page.
- **A sequence diagram** (`{{flow:<name>}}`) is for when who calls whom, across your server, your app, JAC and the model, is the hard part to follow.

## The Markdown the docs draw

Pages are Markdown. The parser draws exactly these blocks, and anything else (raw HTML, a plain quote, a nested list, a language it doesn't know) throws and fails the build.

- **Titles:** `# Title`, then the lead. Sections are `##`, sub-sections `###`.
- **Code fences** take a language (`python`, `typescript`, `bash`, `json` or `text`; see `md/codeSample.ts`), then an optional tab label, then an optional `for=python` or `for=typescript`.
  - A tab label looks like ```` ```bash .env ```` or ```` ```text Output ````.
  - `for=` marks a shell command as belonging to one SDK language: it wears that language's tab and logo, as in ```` ```bash Python for=python ````.
  - Fences with nothing between them share one card, a tab each.
  - Every card follows the reader's chosen language, on this page and the next.
- **Callouts** use GitHub's alerts: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`.
- **Placeholders:** a placeholder on a line of its own pulls in shared Markdown:

| Placeholder | What it brings in | From |
| --- | --- | --- |
| `{{install}}` | The install command, per language | The home page's quick start |
| `{{install:hosted-tools}}`, `{{install:search}}`, `{{install:youtube}}` | The install of the extras hosted tools need, per language | `md/snippets/fences/extraFences.ts` |
| `{{first-request}}` | The agent with no tools, and its run | `GetStarted/Quickstart/firstRequest.ts`; also the overview's hero |
| `{{quickstart:define}}`, `{{quickstart:run}}` | The quick start's steps after install | The home page's quick start |
| `{{quickstart:file}}` | Those steps as one file | `Tools/Tools/quickstartFile.ts` |
| `{{start-run}}` | Starting a run, with its imports | `Agents/Runs/startRun.ts` |
| `{{hosted-tools}}`, `{{pricing}}`, `{{price:<id>}}` | The hosted tools, what bills, one tool's price | `billing/` |
| `{{providers}}` | The providers JAC runs on | The models section |
| `{{faq}}` | The site's FAQ | The home page's FAQ |
| `{{flow:<name>}}` | A sequence diagram of how a call runs, or how a message steers a run | The page's own `<name>Flow.ts`, named in `catalog/toolCallFlows.ts` |

A new placeholder is named in `md/snippets/docsSnippets.ts`. What it's built from lives with the page that owns it, or in `md/snippets/` when several pages share it.

A page's header can offer an action, set on its entry in `catalog/docsNav.ts`: `action: "apiKey"` adds "Get API key". Give it to pages whose first step needs a JAC key.

## Adding a page

1. **Decide where it goes**, using the rules above: a group, a page, or a section of a page that exists.
2. **Add its slug** in `catalog/docsNav.ts`, in its group, at its place in the reader's path. A slug is the URL in kebab case: `streaming-events`.
3. **Create its folder:** `src/docs/<Group>/<PageName>/`, holding `<pageName>.md` and `<PageName>.tsx`. Copy `Reference/Errors/Errors.tsx`: a page component is one line, `<MarkdownPage slug="…" />`. Anything only this page uses goes in the same folder.
4. **Register the component** in `catalog/docsPages.ts`.
5. **Write the lead**, then the sections, following the order and the template it's closest to.
6. **Link to it from where readers come from:** the group's first page, a "What's next" list, and the pages that mention it. The sidebar, the overview's page list, ⌘K, `/docs/<slug>.md` and `llms.txt` all pick it up on their own.
7. **Run the checks:**
   - `bun run check`
   - `bun run test:rules`: the page's folder, Markdown, component and registry.
   - `bun run test:e2e`: it renders, its Markdown serves, every link and anchor resolves, no layout shifts, and ⌘K finds it.

## Reviewing a docs change

- The lead stands alone, in two sentences or fewer.
- Each heading reads alone and follows the patterns above. A renamed heading has had its links updated.
- The sections follow the page's order, or its template.
- Each fact has one home, and the other pages link to it.
- Every sample is in both languages, and runs on the default provider.
- No price, install command or provider is typed in by hand.
- No comparison with other SDKs.
