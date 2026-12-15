import { BRANCHES, getBranchById, type BranchId } from "./roofChiefs";

function sample(street: string, city: string, zip: string, branchId: BranchId) {
  const branch = getBranchById(branchId);
  return {
    id: `demo-${zip}`,
    formattedAddress: `${street}, ${city}, TX ${zip}`,
    street,
    city,
    zip,
    state: "TX",
    branchId,
    branchName: branch.name,
    branchPhone: branch.phoneDisplay,
    stormZoneNote: branch.stormZoneNote,
    source: "demo" as const,
  };
}

export const DEMO_ADDRESSES = [
  sample("101 Sample Oak Lane", "San Antonio", "78251", "san-antonio"),
  sample("202 Example Ridge Rd", "Round Rock", "78664", "austin"),
  sample("303 Demo Creek Dr", "Katy", "77494", "houston"),
  sample("404 Sample Ranch Way", "Cuero", "77954", "cuero"),
  sample("505 Example Hill Ct", "Austin", "78701", "austin"),
  sample("606 Sample Bay Blvd", "Houston", "77002", "houston"),
  sample("707 Demo Prairie Ln", "Victoria", "77901", "cuero"),
];
export type AddressLookupResult = (typeof DEMO_ADDRESSES)[number];

function normalize(value: string) {
  return value.toLowerCase().replace(/[.,]/g, "").replace(/\s+/g, " ").trim();
}

// Match the entire query from a word boundary. Never substitute an unrelated address.
export function lookupAddresses(input: string) {
  const query = normalize(input);
  if (query.length < 3) return [];
  return DEMO_ADDRESSES.filter(({ formattedAddress }) =>
    (" " + normalize(formattedAddress)).includes(" " + query),
  );
}

// Validate a copy. Preserve the customer's actual spelling, unit and punctuation on the lead.
export function parseTexasAddress(value: string) {
  const line = value.trim().replace(/\s+/g, " ");
  const end = line.match(
    /(?:,\s*|\s+)(?:TX|Texas)(?:,\s*|\s+)((?:7[5-9]\d{3}|733\d{2}|885\d{2})(?:-\d{4})?)$/i,
  );
  if (!end) return null;
  const streetCity = line.slice(0, end.index);
  // Commas allow street names without a suffix. Also accept ordinary unpunctuated addresses.
  const parts =
    streetCity.match(/^(.+),\s*([a-z][a-z .'-]*[a-z])$/i) ??
    streetCity.match(
      /^(.+?\s(?:street|st|road|rd|avenue|ave|boulevard|blvd|drive|dr|lane|ln|court|ct|way|circle|cir|place|pl|trail|trl|parkway|pkwy|highway|hwy|loop|pass|run|terrace|ter|cove|cv|path|bend|creek|oak|ridge|hill|vista|park)\.?(?:\s+(?:(?:apt|unit|ste|suite)\.?\s*|#)[\w-]+)?)\s+([a-z][a-z .'-]*[a-z])$/i,
    );
  if (
    !parts ||
    !/^\d+[a-z]?\s+(?=.*[a-z])[\w .#'/-]+(?:,\s*(?:apt|unit|ste|suite|#)\.?\s*[\w-]+)?$/i.test(
      parts[1],
    )
  )
    return null;
  return { city: parts[2], zip: end[1] };
}

export function isCompleteAddress(value: string) {
  return parseTexasAddress(value) !== null;
}

// Only a listed city or neighborhood counts as a coverage match.
// General phone routing falls back to HQ and cannot establish coverage.
export function serviceAreaFor(city: string) {
  const location = normalize(city);
  return BRANCHES.find((branch) =>
    [branch.city, ...branch.neighborhoods].some(
      (area) => normalize(area) === location,
    ),
  );
}

// Only send a house number and a short street prefix to the suggestion provider.
// Skip completed addresses and stop searching at commas and unit designators.
export function streetPrefix(value: string) {
  const street = value.trim().replace(/\s+/g, " ");
  if (
    street.length > 36 ||
    !/^\d{1,7}[a-z]? (?:[a-z .'-]|\d{1,3}(?:st|nd|rd|th)\b){2,}$/i.test(
      street,
    ) ||
    /\b(apt|suite|ste|unit|tx|texas)\b/i.test(street)
  )
    return "";
  return street.slice(0, 22).trim();
}

const streetSuffixes: Record<string, string> = {
  st: "street",
  rd: "road",
  ave: "avenue",
  dr: "drive",
  blvd: "boulevard",
  ln: "lane",
  ct: "court",
  cir: "circle",
  pl: "place",
  trl: "trail",
  pkwy: "parkway",
  hwy: "highway",
  ter: "terrace",
  cv: "cove",
};

// Keep the house number and street name intact. Expand only a suffix,
// including one before a trailing direction, so "St" still matches "Stree".
function expandSuffix(street: string) {
  const parts = street.split(" ");
  const direction = /^([ns][ew]?|[ew])$/.test(parts[parts.length - 1]);
  const index = parts.length - (direction ? 2 : 1);
  if (index < 2) return street;
  parts[index] = streetSuffixes[parts[index]] ?? parts[index];
  return parts.join(" ");
}

export function matchesStreet(street: string, input: string) {
  const candidate = normalize(street);
  const wanted = normalize(input);
  return (
    candidate.startsWith(wanted) ||
    expandSuffix(candidate).startsWith(expandSuffix(wanted))
  );
}

export function mapSuggestions(texts: string[], prefix: string) {
  const matches = new Set<string>();
  for (const text of texts) {
    const parts = text.match(
      /^([^,]+),\s*([^,]+),\s*TX,?\s+(\d{5}(?:-\d{4})?)(?:, USA)?$/i,
    );
    if (!parts) continue;
    const [, street, city, zip] = parts;
    const address = `${street}, ${city}, TX ${zip}`;
    if (!matchesStreet(street, prefix) || !isCompleteAddress(address)) continue;
    matches.add(address);
  }
  return [...matches].slice(0, 5);
}
