import { lookupAddresses } from "@/data/demoAddresses";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ demoMode: true, results: lookupAddresses(query) });
}
