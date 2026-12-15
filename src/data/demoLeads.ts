import { z } from "zod";
import {
  BRANCHES,
  SERVICES,
  chicagoDate,
  getBranchById,
  getServiceBySlug,
} from "./roofChiefs";
import {
  DEMO_ADDRESSES,
  isCompleteAddress,
  parseTexasAddress,
  serviceAreaFor,
} from "./demoAddresses";

export const VISITS = [
  "Personal Consultation",
  "Inspection Without a Meeting",
  "Inspect Now, Discuss Later",
] as const;
export const COVERAGE = "Coverage check";
export const INFORMATION = "Information Only";
export const EXPERIENCES = [...VISITS, INFORMATION] as const;
export const WINDOWS = [
  "Morning (8:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
  "Urgent Leak / Emergency Tarping",
] as const;
export const CONTACT = ["Email", "Text", "Phone"] as const;
export const NOTIFICATIONS = ["Text", "Phone", "Email", "None"] as const;
export const FINDINGS = ["Email", "Text"] as const;
export const PRESENCE = ["Yes", "No", "Unsure"] as const;
export const REPRESENTATIVES = [
  "Alex Sample",
  "Sam Demo",
  "Jamie Example",
] as const;
export const STATUS_OPTIONS = [
  "New",
  "Assigned",
  "Inspection Requested",
  "Inspection Confirmed",
  "Inspection Completed",
  "Estimate Sent",
  "Won",
  "Closed",
] as const;
export type LeadStatus = (typeof STATUS_OPTIONS)[number];

const service = z.enum(SERVICES.map((s) => s.slug));
const branchId = z.enum(BRANCHES.map((b) => b.id));
const inspectionFields = {
  address: z
    .string()
    .trim()
    .max(180)
    .refine(
      isCompleteAddress,
      "Include a street number and name, city, TX and ZIP. Try a comma before the city.",
    ),
  addressVerificationStatus: z.enum(["Verified", "Manual"]),
  propertyType: z.enum(["Residential", "Commercial"]),
  preferredDate: z.iso.date("Choose a valid inspection date."),
  preferredWindow: z.enum(WINDOWS),
  homeownerPresence: z.enum(PRESENCE),
  arrivalNotification: z.enum(NOTIFICATIONS),
  propertyAccessAuthorized: z.boolean(),
  accessInstructions: z.string().trim().max(300).default(""),
  findingsDeliveryMethod: z.enum(FINDINGS),
  estimateRequested: z.boolean(),
  insuranceClaim: z.boolean().default(false),
  financingInterest: z.boolean().default(false),
};

export const visitSchema = z
  .object(inspectionFields)
  .superRefine((data, ctx) => {
    if (data.preferredDate < chicagoDate(1)) {
      ctx.addIssue({
        code: "custom",
        message: "Choose a future date in Central Time.",
      });
    }
    if (!data.propertyAccessAuthorized) {
      ctx.addIssue({
        code: "custom",
        message: "Authorize safe exterior access to request an inspection.",
      });
    }
    if (
      data.addressVerificationStatus === "Verified" &&
      !DEMO_ADDRESSES.some((a) => a.formattedAddress === data.address)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Select a sample property or use manual entry.",
      });
    }
  });

const common = {
  demoMode: z.literal(true),
  service,
  branchId: branchId.default("san-antonio"),
  preferredContactMethod: z.enum(CONTACT),
  noCalls: z.boolean().optional(),
  email: z.string().trim().max(254).default(""),
  phone: z.string().trim().max(25).default(""),
  salesFollowUpPreference: z.enum(["Yes", "No"]).default("No"),
  notes: z.string().trim().max(1000).default(""),
};

export function requiredContacts(
  method: string,
  notification?: string,
  findings?: string,
) {
  const choices = [method, notification, findings];
  return {
    email: choices.includes("Email"),
    phone: choices.includes("Text") || choices.includes("Phone"),
  };
}

function validPhone(phone: string) {
  return (
    /^\+?[\d ()-]+$/.test(phone) &&
    /^1?[2-9]\d{9}$/.test(phone.replace(/\D/g, ""))
  );
}

export const callbackSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine(validPhone, "Enter a US phone number with area code."),
});

export const requestSchema = z
  .discriminatedUnion("inspectionExperience", [
    z.strictObject({
      ...common,
      inspectionExperience: z.literal(INFORMATION),
      name: z.string().trim().max(80).default(""),
    }),
    z.strictObject({
      ...common,
      ...inspectionFields,
      inspectionExperience: z.enum(VISITS),
      name: z
        .string()
        .trim()
        .min(1, "Enter a name for the inspection.")
        .max(80),
    }),
  ])
  .superRefine((data, ctx) => {
    const visit = data.inspectionExperience === INFORMATION ? undefined : data;
    if (visit) {
      const result = visitSchema.safeParse(visit);
      if (!result.success) {
        for (const issue of result.error.issues)
          ctx.addIssue({ code: "custom", message: issue.message });
      }
    }
    if (
      data.noCalls &&
      (data.preferredContactMethod === "Phone" ||
        visit?.arrivalNotification === "Phone")
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Choose email or text for a request without phone calls.",
      });
    }
    const needs = requiredContacts(
      data.preferredContactMethod,
      visit?.arrivalNotification,
      visit?.findingsDeliveryMethod,
    );
    if (
      (needs.email || data.email) &&
      !z.email().safeParse(data.email).success
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid email for the selected preferences.",
      });
    }
    if ((needs.phone || data.phone) && !validPhone(data.phone)) {
      ctx.addIssue({
        code: "custom",
        message: data.noCalls
          ? "Enter a valid US mobile number for texts."
          : "Enter a valid US number for calls or texts.",
      });
    }
  });

// Stored records can outlive their requested date, so only validate future dates at intake.
export const recordSchema = z.object({
  ...common,
  ...z.object(inspectionFields).partial().shape,
  id: z.string(),
  confirmationId: z.string(),
  name: z.string(),
  branchName: z.string(),
  branchPhone: z.string(),
  serviceLabel: z.string(),
  estimatedRange: z.string(),
  createdAt: z.string(),
  inspectionExperience: z.enum([...EXPERIENCES, COVERAGE]),
  branchId: branchId.nullable(),
  preferredContactMethod: z.enum(CONTACT).nullable(),
  callbackRequested: z.boolean().optional(),
  mapSuggested: z.boolean().optional(),
  coverageStatus: z.enum(["In service area", "Needs review"]).optional(),
  appointmentStatus: z.enum([
    "Not requested",
    "Requested",
    "Confirmed",
    "Completed",
  ]),
  assignedRepresentative: z.enum(REPRESENTATIVES).nullable(),
  leadSource: z.enum(["Website demo", "Sample record", "Homepage coverage"]),
  status: z.enum(STATUS_OPTIONS),
  isDemoSeed: z.boolean().optional(),
});

export type LeadRecord = z.output<typeof recordSchema>;

export function checkCoverage(
  input: string,
  mapSuggested = false,
): LeadRecord | null {
  const address = input.trim();
  const property = parseTexasAddress(address);
  if (!property || address.length > 180) return null;
  const branch = serviceAreaFor(property.city);
  const id = crypto.randomUUID();
  return {
    id,
    confirmationId: `RC-${id.slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    demoMode: true,
    leadSource: "Homepage coverage",
    inspectionExperience: COVERAGE,
    address,
    addressVerificationStatus: "Manual",
    callbackRequested: false,
    mapSuggested,
    coverageStatus: branch ? "In service area" : "Needs review",
    branchId: branch?.id ?? null,
    branchName: branch?.name ?? "Territory pending review",
    branchPhone: branch?.phoneDisplay ?? "",
    service: "roofing",
    serviceLabel: getServiceBySlug("roofing").name,
    name: "",
    phone: "",
    email: "",
    preferredContactMethod: null,
    appointmentStatus: "Not requested",
    salesFollowUpPreference: "No",
    assignedRepresentative: null,
    status: "New",
    estimatedRange: "",
    notes: "",
  };
}

export function createLead(
  data: z.output<typeof requestSchema>,
  coverage?: LeadRecord,
): LeadRecord {
  const branch = getBranchById(data.branchId);
  const info = getServiceBySlug(data.service);
  const visit = data.inspectionExperience !== INFORMATION;
  const previous =
    data.inspectionExperience !== INFORMATION &&
    coverage?.inspectionExperience === COVERAGE &&
    data.address === coverage.address
      ? coverage
      : undefined;
  const id = previous?.id ?? crypto.randomUUID();
  return {
    ...data,
    id,
    confirmationId:
      previous?.confirmationId ?? `RC-${id.slice(0, 8).toUpperCase()}`,
    branchId: previous ? previous.branchId : branch.id,
    branchName: previous?.branchName ?? branch.name,
    branchPhone: previous?.branchPhone ?? branch.phoneDisplay,
    coverageStatus: previous?.coverageStatus,
    mapSuggested: previous?.mapSuggested,
    callbackRequested: data.noCalls ? false : previous?.callbackRequested,
    phone: data.phone || (data.noCalls ? "" : previous?.phone) || "",
    serviceLabel: info.name,
    estimatedRange: visit
      ? info.typicalRange
          .map((n) => "$" + n.toLocaleString("en-US"))
          .join(" – ")
      : "",
    createdAt: previous?.createdAt ?? new Date().toISOString(),
    leadSource: previous?.leadSource ?? "Website demo",
    appointmentStatus: visit ? "Requested" : "Not requested",
    status: visit ? "Inspection Requested" : "New",
    assignedRepresentative: previous?.assignedRepresentative ?? null,
  };
}

export function setStage(lead: LeadRecord, status: LeadStatus): LeadRecord {
  if (
    status.startsWith("Inspection") &&
    lead.appointmentStatus === "Not requested"
  )
    return lead;
  const updated = { ...lead, status };
  if (status === "Inspection Requested")
    updated.appointmentStatus = "Requested";
  if (status === "Inspection Confirmed")
    updated.appointmentStatus = "Confirmed";
  if (status === "Inspection Completed")
    updated.appointmentStatus = "Completed";
  return updated;
}

export function sampleLeads(): LeadRecord[] {
  // Retain the four original demo IDs and territories, with synthetic properties.
  const samples = [
    [
      "Elena Garza",
      "roofing",
      "Inspection Confirmed",
      "Hail check before filing a claim.",
    ],
    [
      "Marcus Bennett",
      "solar",
      "Estimate Sent",
      "Roof and solar financing options.",
    ],
    ["Westside Commons HOA", "siding", "New", "Clubhouse siding upgrade."],
    [
      "Darrell & Patty Koenig",
      "gutters",
      "Won",
      "Bronze gutters with leaf guards.",
    ],
  ] as const;
  return samples.map(([name, service, status, notes], i) => {
    const property = DEMO_ADDRESSES[i];
    const lead = createLead({
      name,
      service,
      notes,
      branchId: property.branchId,
      demoMode: true,
      phone: `(210) 555-010${i}`,
      email: `sample${i + 1}@example.com`,
      address: property.formattedAddress,
      addressVerificationStatus: "Verified",
      inspectionExperience: VISITS[i % 3],
      preferredContactMethod: "Email",
      homeownerPresence: i === 1 ? "No" : "Yes",
      propertyAccessAuthorized: true,
      accessInstructions: "",
      arrivalNotification: "Text",
      findingsDeliveryMethod: "Email",
      estimateRequested: i !== 0,
      salesFollowUpPreference: "No",
      propertyType: i === 2 ? "Commercial" : "Residential",
      insuranceClaim: i === 0,
      financingInterest: i % 2 === 1,
      preferredWindow: WINDOWS[i % 2],
      preferredDate: chicagoDate(i === 1 || i === 3 ? -i : i + 1),
    });
    return setStage(
      {
        ...lead,
        appointmentStatus: i === 1 || i === 3 ? "Completed" : "Requested",
        isDemoSeed: true,
        id: `seed-${i + 1}`,
        confirmationId: `RC-DEMO-0${i + 1}`,
        leadSource: "Sample record",
        assignedRepresentative: i === 2 ? null : REPRESENTATIVES[i % 3],
      },
      status,
    );
  });
}
