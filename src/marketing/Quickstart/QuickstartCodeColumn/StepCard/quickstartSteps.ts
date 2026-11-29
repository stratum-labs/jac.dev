import type { Language } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { product } from "@/site/product";

const { typescriptImport } = product.packages;

/** One step of the quickstart after install: its title, and its code per language. */
export type QuickstartStep = {
  id: string;
  title: string;
  code: Record<Language, string>;
};

/**
 * The quickstart's steps after install: define an agent with hosted tools,
 * then run it. The first holds every import, so the two pasted in order are
 * one file that runs with a provider's key and JAC_API_KEY. Written against
 * the JAC API as it will ship: one top-level package, with hosted tools in
 * jac.tools (installed as jac-ai; TypeScript imports the npm name). The agent
 * names its model; the run is given the chat.completions client that serves
 * it. The SDK repo (still grit-sdk) is being brought in line with it.
 * TypeScript is a preview of the planned package's shape.
 */
export const quickstartSteps: ReadonlyArray<QuickstartStep> = [
  {
    id: "define",
    title: "Define an agent",
    code: {
      python: `
import asyncio
import os

from openai import OpenAI
from jac import Agent, Run
from jac.tools import FetchUrl, SearchWeb

agent = Agent(
    instructions="You are a research agent. Cite your sources.",
    model="anthropic/claude-opus-5.5",
    tools=(
        SearchWeb(),  # hosted, billed to JAC_API_KEY
        FetchUrl(),
    ),
)
`,
      typescript: `
import OpenAI from "openai";
import { Agent, Run } from "${typescriptImport}";
import { FetchUrl, SearchWeb } from "${typescriptImport}/tools";

const agent = new Agent({
  instructions: "You are a research agent. Cite your sources.",
  model: "anthropic/claude-opus-5.5",
  tools: [
    new SearchWeb(), // hosted, billed to JAC_API_KEY
    new FetchUrl(),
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
# any chat.completions client: here, OpenRouter's
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"],
)


async def main() -> None:
    run = Run(
        agent,
        client=client,
        messages=[
            {
                "role": "user",
                "content": "What changed in asyncio in 3.13?",
            },
        ],
    )
    async for event in run:
        if event.kind == "text":
            print(event.content, end="")
        elif event.kind == "tool_result":
            print(event.label, event.detail or "")


asyncio.run(main())
`,
      typescript: `
// any chat.completions client: here, OpenRouter's
const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const run = new Run(agent, {
  client,
  messages: [
    { role: "user", content: "What changed in asyncio in 3.13?" },
  ],
});

for await (const event of run) {
  switch (event.kind) {
    case "text":
      process.stdout.write(event.content);
      break;
    case "tool_result":
      console.log(event.label, event.detail ?? "");
  }
}
`,
    },
  },
];
