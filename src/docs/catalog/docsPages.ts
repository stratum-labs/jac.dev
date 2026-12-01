import type { ComponentType } from "react";

import { Agents } from "@/docs/Agents/Agents/Agents";
import { Runs } from "@/docs/Agents/Runs/Runs";
import { StreamingEvents } from "@/docs/Agents/StreamingEvents/StreamingEvents";
import { Transcripts } from "@/docs/Agents/Transcripts/Transcripts";
import { UiLabels } from "@/docs/Agents/UiLabels/UiLabels";
import { UsageAndCost } from "@/docs/Agents/UsageAndCost/UsageAndCost";
import { Pricing } from "@/docs/GetStarted/Pricing/Pricing";
import { Providers } from "@/docs/GetStarted/Providers/Providers";
import { Quickstart } from "@/docs/GetStarted/Quickstart/Quickstart";
import { ReleaseNotes } from "@/docs/GetStarted/ReleaseNotes/ReleaseNotes";
import { ApiReference } from "@/docs/Reference/ApiReference/ApiReference";
import { Errors } from "@/docs/Reference/Errors/Errors";
import { Faq } from "@/docs/Reference/Faq/Faq";
import { PythonReference } from "@/docs/Reference/PythonReference/PythonReference";
import { Typescript } from "@/docs/Reference/Typescript/Typescript";
import { ClientTools } from "@/docs/Tools/ClientTools/ClientTools";
import { FetchPage } from "@/docs/Tools/FetchPage/FetchPage";
import { Tools } from "@/docs/Tools/Tools/Tools";
import { WatchYoutube } from "@/docs/Tools/WatchYoutube/WatchYoutube";
import { WebSearch } from "@/docs/Tools/WebSearch/WebSearch";
import { YourTools } from "@/docs/Tools/YourTools/YourTools";

/** Every docs page at /docs/<slug>, by slug, as the page's own component; the overview, at /docs, draws its own. */
export const docsPages: Readonly<Record<string, ComponentType>> = {
  "quickstart": Quickstart,
  "providers": Providers,
  "pricing": Pricing,
  "release-notes": ReleaseNotes,
  "agents": Agents,
  "runs": Runs,
  "streaming-events": StreamingEvents,
  "ui-labels": UiLabels,
  "usage-and-cost": UsageAndCost,
  "transcripts": Transcripts,
  "tools": Tools,
  "your-tools": YourTools,
  "client-tools": ClientTools,
  "web-search": WebSearch,
  "fetch-page": FetchPage,
  "watch-youtube": WatchYoutube,
  "python-reference": PythonReference,
  "typescript": Typescript,
  "errors": Errors,
  "faq": Faq,
  "api-reference": ApiReference,
};
