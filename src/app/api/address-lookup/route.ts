import {
  lookupAddresses,
  mapSuggestions,
  streetPrefix,
} from "@/data/demoAddresses";

// Preserve the original fixture endpoint. Live queries use a POST to avoid
// putting typed text in browser history or the site's request URLs.
export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ demoMode: true, results: lookupAddresses(query) });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const prefix =
    typeof body?.prefix === "string" ? streetPrefix(body.prefix) : "";
  const headers = { "Cache-Control": "no-store" };
  if (!prefix || prefix !== body.prefix) {
    return Response.json({ results: [] }, { status: 400, headers });
  }

  const query = new URLSearchParams({
    f: "json",
    text: prefix,
    category: "Address",
    countryCode: "USA",
    searchExtent: "-106.65,25.82,-93.51,36.50",
    location: "-98.49,29.42",
    maxSuggestions: "15",
  });
  try {
    const response = await fetch(
      "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/suggest?" +
        query,
      {
        cache: "no-store",
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(3000)]),
      },
    );
    if (!response.ok) throw new Error("Lookup unavailable");
    const data = await response.json();
    if (!Array.isArray(data?.suggestions))
      throw new Error("No suggestion response");
    const texts = data.suggestions.flatMap(
      (item: { text?: unknown; isCollection?: boolean }) =>
        !item?.isCollection && typeof item?.text === "string"
          ? [item.text]
          : [],
    );
    return Response.json(
      { results: mapSuggestions(texts, prefix) },
      { headers },
    );
  } catch {
    return Response.json({ results: [] }, { status: 503, headers });
  }
}
