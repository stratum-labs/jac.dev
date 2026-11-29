# Providers

JAC runs on any provider that serves the `chat.completions` API. Pass the run a client for your provider, and name the agent's model as that provider lists it.

## Pass a client

A run takes an OpenAI SDK client, pointed at whichever provider you choose. Your provider's key stays in your code: JAC never reads it.

{{first-request}}

## Swap providers

Change the client's `base_url` and key, and the agent's `model` to the name that provider lists it under. Nothing else about the agent changes: its tools, labels and events work the same on every provider.

```python
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"],
)
agent = Agent(
    instructions="You are a helpful assistant.",
    model="openai/gpt-5",
)
```
```typescript
const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});
const agent = new Agent({
  instructions: "You are a helpful assistant.",
  model: "openai/gpt-5",
});
```

## Where models run

Each model family and the provider or endpoint it runs through. A local server works the same way: point the client at it.

{{providers}}
