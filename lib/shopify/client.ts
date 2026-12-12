import { env } from "@/env";
import { SHOPIFY_API_VERSION } from "./api-version";

// Fängt hängende Verbindungen ab, damit die Seite nicht bis zum
// Funktions-Timeout auf Shopify wartet.
const SHOPIFY_TIMEOUT_MS = 8_000;

type GraphQLResponse<TData> = {
  data?: TData;
  errors?: Array<{ message: string }>;
};

type CacheOptions = { revalidate: number; tags: string[] };

export function isStorefrontConfigured(): boolean {
  return Boolean(env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN);
}

export async function storefrontFetch<TData>(
  query: string,
  variables: Record<string, unknown>,
  cache: CacheOptions
): Promise<TData> {
  const token = env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;
  if (!token) {
    throw new Error("NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN fehlt");
  }

  const response = await fetch(
    `https://${env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(SHOPIFY_TIMEOUT_MS),
      next: { revalidate: cache.revalidate, tags: cache.tags },
    }
  );

  if (!response.ok) {
    // Bei Störungen liefert Shopify eine HTML-Fehlerseite statt JSON.
    const text = await response.text();
    throw new Error(`Shopify API ${response.status}: ${text.slice(0, 200)}`);
  }

  const json = (await response.json()) as GraphQLResponse<TData>;
  if (json.errors?.length) {
    throw new Error(json.errors.map((entry) => entry.message).join("; "));
  }
  if (!json.data) {
    throw new Error("Shopify-Antwort ohne Daten");
  }
  return json.data;
}
