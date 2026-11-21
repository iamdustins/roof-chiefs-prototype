import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import {
  BRANCHES,
  getBranchById,
  getServiceBySlug,
  matchNearestBranch,
  type BranchId,
  type ServiceSlug,
} from "@/data/roofChiefs";

export type LeadStatus =
  | "New"
  | "Inspection Scheduled"
  | "Estimate Sent"
  | "Won";

export interface LeadRecord {
  id: string;
  confirmationId: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  propertyType: "Residential" | "Commercial";
  service: ServiceSlug;
  serviceLabel: string;
  branchId: BranchId;
  branchName: string;
  branchPhone: string;
  insuranceClaim: boolean;
  financingInterest: boolean;
  preferredDate: string;
  preferredWindow: string;
  estimatedRange: string;
  notes: string;
  status: LeadStatus;
  crmSyncStatus: "synced" | "ready";
  googleCalendarUrl: string;
  createdAt: string;
  isDemoSeed?: boolean;
}

const LEADS_FILE = path.join(
  process.env.TMPDIR || process.env.TEMP || "/tmp",
  "roof-chiefs-leads.json"
);

const INITIAL_DEMO_LEADS: LeadRecord[] = [
  {
    id: "seed-1",
    confirmationId: "RC-2026-4108",
    name: "Elena Garza",
    phone: "(210) 555-0143",
    email: "elena.garza@example.com",
    address: "19402 Huebner Rd, San Antonio, TX 78258",
    propertyType: "Residential",
    service: "roofing",
    serviceLabel: "Roofing Services",
    branchId: "san-antonio",
    branchName: "San Antonio HQ & Surrounding Areas",
    branchPhone: "(210) 414-0128",
    insuranceClaim: true,
    financingInterest: false,
    preferredDate: "2026-11-23",
    preferredWindow: "Morning (8:00 AM – 12:00 PM)",
    estimatedRange: "$8,500 – $26,500",
    notes: "Quarter-sized hail reported last week; requesting drone photo inspection before filing claim.",
    status: "Inspection Scheduled",
    crmSyncStatus: "ready",
    googleCalendarUrl: buildGoogleCalendarUrl(
      "Roof Chiefs Free Inspection — Elena Garza",
      "19402 Huebner Rd, San Antonio, TX 78258",
      "2026-11-23",
      "Morning (8:00 AM – 12:00 PM)",
      "Roofing Services • Hail Insurance Inspection • (210) 414-0128"
    ),
    createdAt: "2026-11-20T15:20:00.000Z",
    isDemoSeed: true,
  },
  {
    id: "seed-2",
    confirmationId: "RC-2026-4109",
    name: "Marcus Bennett",
    phone: "(512) 555-0188",
    email: "mbennett@example.com",
    address: "221 E Main St, Round Rock, TX 78664",
    propertyType: "Residential",
    service: "solar",
    serviceLabel: "Solar Panel Services",
    branchId: "austin",
    branchName: "Austin & Central Texas",
    branchPhone: "(512) 361-1778",
    insuranceClaim: false,
    financingInterest: true,
    preferredDate: "2026-11-24",
    preferredWindow: "Afternoon (12:00 PM – 4:00 PM)",
    estimatedRange: "$16,000 – $38,000",
    notes: "Interested in bundling Class 4 shingle replacement with 8kW solar array + financing.",
    status: "Estimate Sent",
    crmSyncStatus: "ready",
    googleCalendarUrl: buildGoogleCalendarUrl(
      "Roof Chiefs Roof + Solar Consult — Marcus Bennett",
      "221 E Main St, Round Rock, TX 78664",
      "2026-11-24",
      "Afternoon (12:00 PM – 4:00 PM)",
      "Roof + Solar Bundle Estimate • (512) 361-1778"
    ),
    createdAt: "2026-11-20T16:45:00.000Z",
    isDemoSeed: true,
  },
  {
    id: "seed-3",
    confirmationId: "RC-2026-4112",
    name: "Westside Commons HOA",
    phone: "(713) 555-0194",
    email: "facilities@westsidehoa.example.com",
    address: "1450 Katy Mills Blvd, Katy, TX 77494",
    propertyType: "Commercial",
    service: "siding",
    serviceLabel: "Siding Services",
    branchId: "houston",
    branchName: "Houston & Greater Gulf Coast",
    branchPhone: "(713) 584-8064",
    insuranceClaim: false,
    financingInterest: false,
    preferredDate: "2026-11-25",
    preferredWindow: "Morning (8:00 AM – 12:00 PM)",
    estimatedRange: "$7,500 – $22,000",
    notes: "Clubhouse fiber-cement siding & 6-inch seamless gutter upgrade quote.",
    status: "New",
    crmSyncStatus: "ready",
    googleCalendarUrl: buildGoogleCalendarUrl(
      "Roof Chiefs Commercial Walk-Through — Westside Commons HOA",
      "1450 Katy Mills Blvd, Katy, TX 77494",
      "2026-11-25",
      "Morning (8:00 AM – 12:00 PM)",
      "Commercial Siding & Gutters • (713) 584-8064"
    ),
    createdAt: "2026-11-20T17:30:00.000Z",
    isDemoSeed: true,
  },
  {
    id: "seed-4",
    confirmationId: "RC-2026-4115",
    name: "Darrell & Patty Koenig",
    phone: "(361) 555-0162",
    email: "koenig.ranch@example.com",
    address: "212 N Esplanade St, Cuero, TX 77954",
    propertyType: "Residential",
    service: "gutters",
    serviceLabel: "Gutter Services",
    branchId: "cuero",
    branchName: "Cuero & Golden Crescent",
    branchPhone: "(361) 243-8180",
    insuranceClaim: false,
    financingInterest: true,
    preferredDate: "2026-11-26",
    preferredWindow: "Afternoon (12:00 PM – 4:00 PM)",
    estimatedRange: "$1,800 – $5,800",
    notes: "6-inch bronze seamless gutters with live-oak leaf guards.",
    status: "Won",
    crmSyncStatus: "ready",
    googleCalendarUrl: buildGoogleCalendarUrl(
      "Roof Chiefs Gutter Measure — Darrell & Patty Koenig",
      "212 N Esplanade St, Cuero, TX 77954",
      "2026-11-26",
      "Afternoon (12:00 PM – 4:00 PM)",
      "6-Inch Seamless Gutters • (361) 243-8180"
    ),
    createdAt: "2026-11-20T18:10:00.000Z",
    isDemoSeed: true,
  },
];

declare global {
  var __roofChiefsLeadsCache: LeadRecord[] | undefined;
}

function buildGoogleCalendarUrl(
  title: string,
  location: string,
  preferredDate: string,
  preferredWindow: string,
  details: string
): string {
  const cleanDate =
    preferredDate && /^\d{4}-\d{2}-\d{2}$/.test(preferredDate)
      ? preferredDate.replace(/-/g, "")
      : new Date(Date.now() + 86400000).toISOString().slice(0, 10).replace(/-/g, "");

  let startHour = "090000";
  let endHour = "100000";
  if (preferredWindow.toLowerCase().includes("afternoon")) {
    startHour = "130000";
    endHour = "140000";
  } else if (preferredWindow.toLowerCase().includes("evening")) {
    startHour = "163000";
    endHour = "173000";
  }

  const dates = `${cleanDate}T${startHour}/${cleanDate}T${endHour}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
    details,
    location: location || "San Antonio, TX",
    ctz: "America/Chicago",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

async function readLeads(): Promise<LeadRecord[]> {
  if (globalThis.__roofChiefsLeadsCache) {
    return globalThis.__roofChiefsLeadsCache;
  }

  try {
    const raw = await fs.readFile(LEADS_FILE, "utf8");
    const parsed = JSON.parse(raw) as LeadRecord[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      globalThis.__roofChiefsLeadsCache = parsed;
      return parsed;
    }
  } catch {
    // Initialize with seed data if file doesn't exist yet
  }

  globalThis.__roofChiefsLeadsCache = [...INITIAL_DEMO_LEADS];
  await persistLeads(globalThis.__roofChiefsLeadsCache);
  return globalThis.__roofChiefsLeadsCache;
}

async function persistLeads(leads: LeadRecord[]): Promise<void> {
  globalThis.__roofChiefsLeadsCache = leads;
  try {
    await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf8");
  } catch {
    // Read-only filesystem fallback still keeps in-memory state intact
  }
}

export async function GET() {
  const leads = await readLeads();
  return NextResponse.json({
    leads,
    webhookConfigured: Boolean(process.env.CRM_WEBHOOK_URL),
    branches: BRANCHES.map((b) => ({ id: b.id, name: b.name, phone: b.phoneDisplay })),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      address?: string;
      propertyType?: "Residential" | "Commercial";
      service?: ServiceSlug;
      branchId?: BranchId;
      lat?: number;
      lon?: number;
      insuranceClaim?: boolean;
      financingInterest?: boolean;
      preferredDate?: string;
      preferredWindow?: string;
      notes?: string;
    };

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const serviceSlug = body.service ?? "roofing";

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name and phone number." },
        { status: 400 }
      );
    }

    const serviceInfo = getServiceBySlug(serviceSlug);
    const branch = body.branchId
      ? getBranchById(body.branchId)
      : matchNearestBranch(body.lat, body.lon, body.address, body.address);

    const codeNum = Math.floor(4200 + Math.random() * 5700);
    const confirmationId = `RC-2026-${codeNum}`;
    const preferredDate =
      body.preferredDate ||
      new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10);
    const preferredWindow =
      body.preferredWindow || "Morning (8:00 AM – 12:00 PM)";
    const address = (body.address ?? "").trim() || `${branch.city}, TX`;

    const estimatedRange = `$${serviceInfo.typicalRange[0].toLocaleString()} – $${serviceInfo.typicalRange[1].toLocaleString()}`;
    const googleCalendarUrl = buildGoogleCalendarUrl(
      `Roof Chiefs Free Inspection — ${serviceInfo.name}`,
      address,
      preferredDate,
      preferredWindow,
      `Confirmation: ${confirmationId}\nBranch: ${branch.name} (${branch.phoneDisplay})\nService: ${serviceInfo.name}\nProperty: ${body.propertyType ?? "Residential"}${
        body.insuranceClaim ? "\nHail / Storm Insurance Inspection Requested" : ""
      }`
    );

    let crmSyncStatus: "synced" | "ready" = "ready";
    const webhookUrl = process.env.CRM_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            confirmationId,
            name,
            phone,
            email: body.email ?? "",
            address,
            service: serviceInfo.name,
            branch: branch.name,
            insuranceClaim: Boolean(body.insuranceClaim),
            financingInterest: Boolean(body.financingInterest),
            preferredDate,
            preferredWindow,
            notes: body.notes ?? "",
          }),
          signal: AbortSignal.timeout(3000),
        });
        if (webhookRes.ok) {
          crmSyncStatus = "synced";
        }
      } catch {
        crmSyncStatus = "ready";
      }
    }

    const newLead: LeadRecord = {
      id: `lead-${Date.now()}`,
      confirmationId,
      name,
      phone,
      email: (body.email ?? "").trim(),
      address,
      propertyType: body.propertyType === "Commercial" ? "Commercial" : "Residential",
      service: serviceInfo.slug,
      serviceLabel: serviceInfo.name,
      branchId: branch.id,
      branchName: branch.name,
      branchPhone: branch.phoneDisplay,
      insuranceClaim: Boolean(body.insuranceClaim),
      financingInterest: Boolean(body.financingInterest),
      preferredDate,
      preferredWindow,
      estimatedRange,
      notes: (body.notes ?? "").trim(),
      status: "New",
      crmSyncStatus,
      googleCalendarUrl,
      createdAt: new Date().toISOString(),
    };

    const current = await readLeads();
    await persistLeads([newLead, ...current]);

    return NextResponse.json({
      ok: true,
      lead: newLead,
      googleCalendarUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process inspection request." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: LeadStatus;
    };
    const validStatuses: LeadStatus[] = [
      "New",
      "Inspection Scheduled",
      "Estimate Sent",
      "Won",
    ];
    if (!body.id || !body.status || !validStatuses.includes(body.status)) {
      return NextResponse.json(
        { ok: false, error: "Invalid lead id or status." },
        { status: 400 }
      );
    }

    const current = await readLeads();
    let updated: LeadRecord | undefined;
    const next = current.map((item) => {
      if (item.id === body.id) {
        updated = { ...item, status: body.status! };
        return updated;
      }
      return item;
    });

    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Lead not found." },
        { status: 404 }
      );
    }

    await persistLeads(next);
    return NextResponse.json({ ok: true, lead: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not update lead status." },
      { status: 500 }
    );
  }
}
