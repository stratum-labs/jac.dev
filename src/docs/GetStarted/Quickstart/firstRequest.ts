import type { SdkLanguage } from "@/site/sdkLanguages";
import { product } from "@/site/product";

const { typescriptImport } = product.packages;

/**
 * The smallest run there is: an agent with no tools, asked one thing, its
 * reply printed as it streams. It needs no JAC key, only the provider's, so it
 * proves the setup before anything else: the overview's hero and the
 * quickstart's first request both show it.
 */
export const firstRequest: Readonly<Record<SdkLanguage, string>> = {
  python: `
import asyncio
import os

from openai import AsyncOpenAI
from jac import Agent, Run

agent = Agent(
    instructions="You are a helpful assistant.",
    model="anthropic/claude-opus-5.5",
)

# any async chat.completions client: here, OpenRouter's
client = AsyncOpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"],
)


async def main() -> None:
    run = Run(
        agent,
        client=client,
        messages=[
            {"role": "user", "content": "Say hello in five words."},
        ],
    )
    async for event in run:
        if event.kind == "text":
            print(event.content, end="")


asyncio.run(main())
`,
  typescript: `
import OpenAI from "openai";
import { Agent, Run } from "${typescriptImport}";

const agent = new Agent({
  instructions: "You are a helpful assistant.",
  model: "anthropic/claude-opus-5.5",
});

// any chat.completions client: here, OpenRouter's
const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const run = new Run(agent, {
  client,
  messages: [{ role: "user", content: "Say hello in five words." }],
});

for await (const event of run) {
  if (event.kind === "text") process.stdout.write(event.content);
}
`,
};
