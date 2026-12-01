export type Product = {
  id: string;
  /** SDK class the price applies to. */
  tool: string;
  name: string;
  /** Headline price in USD per 1k units. */
  perThousand: number;
  unit: "requests" | "pages" | "videos";
  /** True when the headline is the lowest of several rates. */
  from?: boolean;
  /** What a call gets you, for the pricing card. */
  includes: ReadonlyArray<string>;
};

/**
 * Hosted-tool pricing, billed per call to the caller's JAC API key.
 * PLACEHOLDER NUMBERS: every price here is a stand-in until billing is decided.
 */
export const pricing = {
  products: [
    {
      id: "search",
      tool: "SearchWeb",
      name: "Search",
      perThousand: 5,
      unit: "requests",
      from: true,
      includes: [
        "Ranked web results",
        "Up to 100 results per call",
        "5 included, then $1 / 1k for each 5 more",
        "Page text for $8 / 1k requests",
      ],
    },
    {
      id: "fetch",
      tool: "FetchUrl",
      name: "Fetch",
      perThousand: 1,
      unit: "pages",
      includes: ["Any public HTTPS page", "Cleaned down to readable text", "Title and canonical URL"],
    },
    {
      id: "watch",
      tool: "WatchYoutube",
      name: "Watch",
      perThousand: 3,
      unit: "videos",
      includes: ["Full transcript and title", "Timestamped, ready to cite", "Watch, Shorts, and youtu.be links"],
    },
  ] satisfies ReadonlyArray<Product>,
  selfHosted: {
    name: "SDK",
    price: "Free",
    detail: "The SDK and your own tools never bill. Only the hosted tools do, per call, to your key.",
    includes: [
      "Agents, tools, and streamed events",
      "Any OpenAI-compatible provider",
      "Your tools, and the client tool bridge",
      "Sessions that stay yours",
    ],
  },
} as const;
