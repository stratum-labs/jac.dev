import type { Language } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";

/** One step of the quickstart after install: its title, and its code per language. */
export type QuickstartStep = {
  id: string;
  title: string;
  code: Record<Language, string>;
};

/**
 * The quickstart's steps after install: add tools, define an agent, run it.
 * Written against the JAC API as it will ship: one top-level package, with
 * hosted tools in jac.tools. The agent names its model; the run is given the
 * chat.completions client that serves it. The SDK repo (still grit-sdk) is
 * being brought in line with it. TypeScript is a preview of the planned
 * package's shape.
 */
export const quickstartSteps: ReadonlyArray<QuickstartStep> = [
  {
    id: "tools",
    title: "Add tools",
    code: {
      python: `
from jac import ClientTool, Tool, ToolLabels

str_replace = Tool(
    name="str_replace",
    description="Replace text in a file open in the user's editor.",
    parameters={
        "type": "object",
        "properties": {
            "path": {"type": "string"},
            "old": {"type": "string"},
            "new": {"type": "string"},
        },
        "required": ["path", "old", "new"],
    },
    client=ClientTool(),  # runs in your app, not on your server
    labels=ToolLabels(running="Editing", done="Edited", detail="path"),
)
`,
      typescript: `
import { ClientTool, Tool } from "jac";

const strReplace = new Tool({
  name: "str_replace",
  description: "Replace text in a file open in the user's editor.",
  parameters: {
    type: "object",
    properties: {
      path: { type: "string" },
      old: { type: "string" },
      new: { type: "string" },
    },
    required: ["path", "old", "new"],
  },
  client: new ClientTool(), // runs in your app, not on your server
  labels: { running: "Editing", done: "Edited", detail: "path" },
});
`,
    },
  },
  {
    id: "define",
    title: "Define an agent",
    code: {
      python: `
from jac import Agent
from jac.tools import FetchUrl, SearchWeb

agent = Agent(
    instructions="You are a research agent. Cite your sources.",
    model="claude-opus-5-5",
    tools=(
        FetchUrl(),  # hosted, billed to JAC_API_KEY
        SearchWeb(),
        str_replace,  # the client tool from the last step
    ),
)
`,
      typescript: `
import { Agent } from "jac";
import { FetchUrl, SearchWeb } from "jac/tools";

const agent = new Agent({
  instructions: "You are a research agent. Cite your sources.",
  model: "claude-opus-5-5",
  tools: [
    new FetchUrl(), // hosted, billed to JAC_API_KEY
    new SearchWeb(),
    strReplace, // the client tool from the last step
  ],
});
`,
    },
  },
  {
    id: "run",
    title: "Run it and stream events",
    code: {
      python: `
import asyncio
import os

from openai import OpenAI
from jac import Run


async def main() -> None:
    run = Run(
        agent,
        client=OpenAI(  # any chat.completions client: here, Anthropic's
            base_url="https://api.anthropic.com/v1/",
            api_key=os.environ["ANTHROPIC_API_KEY"],
        ),
        messages=[{"role": "user", "content": "What changed in asyncio in 3.13?"}],
    )
    async for event in run:
        if event.kind == "text":
            print(event.content, end="")
        elif event.kind in {"thinking", "tool_call", "tool_result"}:
            print(event.label, event.detail or "")


asyncio.run(main())
`,
      typescript: `
import OpenAI from "openai";
import { Run } from "jac";

const run = new Run(agent, {
  client: new OpenAI({
    // any chat.completions client: here, Anthropic's
    baseURL: "https://api.anthropic.com/v1/",
    apiKey: process.env.ANTHROPIC_API_KEY,
  }),
  messages: [{ role: "user", content: "What changed in asyncio in 3.13?" }],
});

for await (const event of run) {
  if (event.kind === "text") process.stdout.write(event.content);
  else if (event.kind !== "finished") console.log(event.label, event.detail ?? "");
}
`,
    },
  },
];
