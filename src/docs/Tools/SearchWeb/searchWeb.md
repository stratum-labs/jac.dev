# Search web

`SearchWeb` gives an agent ranked results from across the web. JAC runs it and bills each call to your API key.

## Add it

In Python, install the `search` extra, which brings in the package `SearchWeb` needs:

{{install:search}}

Then list the tool on your agent:

```python
from jac.tools import SearchWeb

agent = Agent(
    instructions="Research the question. Cite your sources.",
    model="anthropic/claude-opus-5.5",
    tools=[SearchWeb()],
)
```
```typescript
import { SearchWeb } from "jac-ai/tools";

const agent = new Agent({
  instructions: "Research the question. Cite your sources.",
  model: "anthropic/claude-opus-5.5",
  tools: [new SearchWeb()],
});
```

## What it takes

The model calls it as `search_web` with one argument, `query`: a question in plain words, with its entities and dates written out. It's a semantic search, so operators like `site:` or quotes don't apply.

## Options

Set these on the tool to shape every search the agent runs. The model doesn't see them, so it can't widen a search past them.

| Option | What it does | Default |
| --- | --- | --- |
| `num_results` | How many results each call returns | `5` |
| `search_type` | How it searches: `"auto"` picks for each query | `"auto"` |
| `include_domains` | Search only these domains, like `["arxiv.org"]` | Every domain |
| `exclude_domains` | Leave these domains out | None |
| `start_published_date` | Only pages published on or after this date, in ISO 8601 (`"2026-01-01"`) | Any date |
| `end_published_date` | Only pages published on or before this date | Any date |
| `max_age_hours` | How old a page's cached text may be, in hours, before it's fetched again live: `0` always fetches live | Cached text, fetched live when there's none |

```python
SearchWeb(
    num_results=10,
    include_domains=["arxiv.org", "openreview.net"],
    start_published_date="2026-01-01",
)
```
```typescript
new SearchWeb({
  numResults: 10,
  includeDomains: ["arxiv.org", "openreview.net"],
  startPublishedDate: "2026-01-01",
});
```

## Output

The results in rank order, numbered: each one's title and link, its author and date where the page has them, and the passages most relevant to the query.

```text Output
1. Solid-state batteries, a year on the road
   URL: https://example.com/solid-state-batteries
   Author: Dana Reyes
   Published: 2026-03-14
   The first cars with solid-state cells have passed a year in service.
   Their range held within 3% of new.

2. What's still holding solid-state cells back
   URL: https://example.org/solid-state-costs
   Published: 2026-02-02
   Cost per kilowatt-hour remains roughly double that of lithium-ion.
```

## When it can't search

| Search | What the model gets |
| --- | --- |
| A search that finds nothing | `No results found.` |
| A search that fails to run | `Error: web search failed for query: <query>` |
| Any search, with the `search` extra [not installed](/docs/errors#when-a-hosted-tool-isn-t-installed) | `Error: tool 'search_web' failed.` |

The model reads any of these as the tool's result, and can search again in other words or answer without it.

## Its step

**Searching the web**, then **Searched web**, with the query as its detail.

## Price

{{price:search}}
