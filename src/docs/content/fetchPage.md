# Fetch page

`FetchUrl` reads a public web page for an agent, cleaned down to its text. JAC runs it and bills each call to your API key.

## Add it

```python
from jac.tools import FetchUrl

agent = Agent(
    instructions="Read the pages you're given.",
    model="anthropic/claude-opus-5.5",
    tools=(FetchUrl(),),
)
```
```typescript
import { FetchUrl } from "jac-ai/tools";

const agent = new Agent({
  instructions: "Read the pages you're given.",
  model: "anthropic/claude-opus-5.5",
  tools: [new FetchUrl()],
});
```

## What it takes

The model calls it as `fetch_url` with one argument, `url`: a public HTTPS address.

## Output

The page's readable text, its markup, scripts and styles stripped, up to 12,000 characters. A page that isn't HTML, like plain text or JSON, comes back as it is.

```text Output
Solid-state batteries, a year on the road The first cars with solid-state cells have…
```

## What it won't fetch

| Address | What the model gets |
| --- | --- |
| Not HTTPS, or a private or local host | `Error: url must resolve to a public host.` |
| A page that redirects too many times | `Error: too many redirects.` |
| A page that answers with an HTTP error | `Error: HTTP <code> fetching <url>.` |
| A YouTube video | `Error: use watch_youtube for YouTube URLs, not fetch_url.`: give the agent [Watch YouTube](/docs/watch-youtube) for those |

## Its step

**Fetching page**, then **Fetched page**, with the page's host and path as its detail.

## Price

{{price:fetch}}
