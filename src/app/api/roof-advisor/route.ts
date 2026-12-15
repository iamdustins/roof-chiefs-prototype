import { buildSmartFallbackReply } from "@/data/demoAdvisor";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages: unknown[] = Array.isArray(body?.messages)
    ? body.messages
    : [];
  const last = messages
    .reverse()
    .find(
      (m): m is { role: string; content: string } =>
        typeof m === "object" &&
        m !== null &&
        "role" in m &&
        m.role === "user" &&
        "content" in m &&
        typeof m.content === "string",
    );
  return Response.json({
    ...buildSmartFallbackReply(last?.content ?? "", body?.context?.branchId),
    mode: "demo",
  });
}
