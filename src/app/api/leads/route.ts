import { createLead, requestSchema, sampleLeads } from "@/data/demoLeads";

export type { LeadRecord, LeadStatus } from "@/data/demoLeads";

const headers = { "Cache-Control": "no-store" };

// Public demo only. Never read the legacy file, environment credentials, or customer records.
export function GET() {
  return Response.json({ demoMode: true, leads: sampleLeads() }, { headers });
}

// Stateless contract for testing. The UI runs this validation locally to keep entries in the tab.
export async function POST(request: Request) {
  const result = requestSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!result.success) {
    return Response.json(
      { ok: false, error: result.error.issues[0].message },
      { status: 400, headers },
    );
  }
  return Response.json(
    { ok: true, lead: createLead(result.data) },
    { headers },
  );
}

// No PATCH handler. Assignment and stage changes only affect the browser's demo copy.
