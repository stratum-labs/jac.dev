# Watch YouTube

`WatchYoutube` gives an agent a video's full transcript, timestamped and ready to cite. JAC runs it and bills each call to your API key.

## Add it

In Python, install the `youtube` extra, which brings in the package `WatchYoutube` needs:

{{install:youtube}}

Then list the tool on your agent:

```python
from jac.tools import WatchYoutube

agent = Agent(
    instructions="Answer from the video. Cite timestamps.",
    model="anthropic/claude-opus-5.5",
    tools=[WatchYoutube()],
)
```
```typescript
import { WatchYoutube } from "jac-ai/tools";

const agent = new Agent({
  instructions: "Answer from the video. Cite timestamps.",
  model: "anthropic/claude-opus-5.5",
  tools: [new WatchYoutube()],
});
```

## What it takes

The model calls it as `watch_youtube` with one argument, `url`: a YouTube watch, Shorts or `youtu.be` link.

## Output

The video's link, then its transcript, each line stamped with when it's said, up to 240,000 characters. The tool asks the model to cite a moment as a link to it, like `[02:15](https://www.youtube.com/watch?v=…&t=135s)`.

```text Output
URL: https://www.youtube.com/watch?v=k3Jd8sPq2Lw

00:00 Today we're taking a solid-state cell apart.
00:04 First, the separator: where a liquid cell has a soaked membrane,
00:09 this one has a ceramic layer thinner than a hair.
```

## When it can't watch

| Video | What the model gets |
| --- | --- |
| A link with no video id in it | `Error: could not extract video ID from <url>.` |
| A video with no transcript | `Error: no transcript available for <url>.` |
| A transcript that couldn't be fetched | `Error: failed to fetch transcript for <url>.` |
| Any video, with the `youtube` extra [not installed](/docs/errors#when-a-hosted-tool-isn-t-installed) | `Error: tool 'watch_youtube' failed.` |

## Its step

**Watching**, then **Watched**. Its detail starts as `youtube.com (id)`, and becomes the video's title while it runs: JAC looks the title up as soon as the model has written the link. See [How a detail fills in](/docs/ui-labels#how-a-detail-fills-in).

## Price

{{price:watch}}
