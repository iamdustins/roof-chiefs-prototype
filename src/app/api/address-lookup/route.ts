import { NextResponse } from "next/server";
import { BRANCHES, matchNearestBranch, type BranchId } from "@/data/roofChiefs";

export interface AddressLookupResult {
  id: string;
  formattedAddress: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lon: number;
  branchId: BranchId;
  branchName: string;
  branchPhone: string;
  stormZoneNote: string;
  source: "google" | "osm" | "curated";
}

const CURATED_TEXAS_ADDRESSES: Array<{
  street: string;
  city: string;
  zip: string;
  lat: number;
  lon: number;
  branchId: BranchId;
}> = [
  {
    street: "7543 Grissom Rd",
    city: "San Antonio",
    zip: "78251",
    lat: 29.4694,
    lon: -98.6274,
    branchId: "san-antonio",
  },
  {
    street: "19402 Huebner Rd",
    city: "San Antonio",
    zip: "78258",
    lat: 29.6199,
    lon: -98.5082,
    branchId: "san-antonio",
  },
  {
    street: "6104 Broadway",
    city: "Alamo Heights",
    zip: "78209",
    lat: 29.4863,
    lon: -98.4633,
    branchId: "san-antonio",
  },
  {
    street: "1200 Congress Ave",
    city: "Austin",
    zip: "78701",
    lat: 30.2747,
    lon: -97.7403,
    branchId: "austin",
  },
  {
    street: "221 E Main St",
    city: "Round Rock",
    zip: "78664",
    lat: 30.5083,
    lon: -97.6789,
    branchId: "austin",
  },
  {
    street: "1450 Katy Mills Blvd",
    city: "Katy",
    zip: "77494",
    lat: 29.7764,
    lon: -95.8147,
    branchId: "houston",
  },
  {
    street: "900 Bagby St",
    city: "Houston",
    zip: "77002",
    lat: 29.7604,
    lon: -95.3698,
    branchId: "houston",
  },
  {
    street: "212 N Esplanade St",
    city: "Cuero",
    zip: "77954",
    lat: 29.0928,
    lon: -97.2896,
    branchId: "cuero",
  },
  {
    street: "105 W Goodwin Ave",
    city: "Victoria",
    zip: "77901",
    lat: 28.8053,
    lon: -97.0036,
    branchId: "cuero",
  },
];

function formatResult(
  id: string,
  street: string,
  city: string,
  state: string,
  zip: string,
  lat: number,
  lon: number,
  source: AddressLookupResult["source"]
): AddressLookupResult {
  const branch = matchNearestBranch(lat, lon, city, zip);
  const cleanStreet = street.trim();
  const cleanCity = city.trim();
  const cleanState = state.trim() || "TX";
  const cleanZip = zip.trim();

  const formattedAddress = [cleanStreet, cleanCity, `${cleanState} ${cleanZip}`.trim()]
    .filter(Boolean)
    .join(", ");

  return {
    id,
    formattedAddress,
    street: cleanStreet,
    city: cleanCity,
    state: cleanState,
    zip: cleanZip,
    lat,
    lon,
    branchId: branch.id,
    branchName: branch.name,
    branchPhone: branch.phoneDisplay,
    stormZoneNote: branch.stormZoneNote,
    source,
  };
}

function getCuratedFallback(query: string): AddressLookupResult[] {
  const q = query.toLowerCase();
  const matches = CURATED_TEXAS_ADDRESSES.filter(
    (item) =>
      item.street.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.zip.includes(q) ||
      q.split(/\s+/).some((token) => token.length >= 3 && (item.street.toLowerCase().includes(token) || item.city.toLowerCase().includes(token)))
  );

  const list = matches.length > 0 ? matches : CURATED_TEXAS_ADDRESSES.slice(0, 4);
  return list.map((item, idx) => {
    const branch = BRANCHES.find((b) => b.id === item.branchId) ?? BRANCHES[0];
    return {
      id: `curated-${idx}-${item.zip}`,
      formattedAddress: `${item.street}, ${item.city}, TX ${item.zip}`,
      street: item.street,
      city: item.city,
      state: "TX",
      zip: item.zip,
      lat: item.lat,
      lon: item.lon,
      branchId: branch.id,
      branchName: branch.name,
      branchPhone: branch.phoneDisplay,
      stormZoneNote: branch.stormZoneNote,
      source: "curated",
    };
  });
}

async function queryGooglePlaces(query: string, apiKey: string): Promise<AddressLookupResult[]> {
  const endpoint = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    `${query}, Texas`
  )}&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, { signal: AbortSignal.timeout(4000) });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    results?: Array<{
      place_id: string;
      formatted_address: string;
      name?: string;
      geometry?: { location?: { lat: number; lng: number } };
    }>;
  };

  return (data.results ?? [])
    .filter((r) => r.formatted_address?.includes("TX"))
    .slice(0, 5)
    .map((r) => {
      const parts = r.formatted_address.split(",").map((p) => p.trim());
      const street = parts[0] || r.name || query;
      const city = parts[1] || "San Antonio";
      const stateZip = (parts[2] || "TX").split(/\s+/);
      const lat = r.geometry?.location?.lat ?? 29.4694;
      const lon = r.geometry?.location?.lng ?? -98.6274;
      return formatResult(
        `g-${r.place_id}`,
        street,
        city,
        stateZip[0] || "TX",
        stateZip[1] || "",
        lat,
        lon,
        "google"
      );
    });
}

async function queryPhoton(query: string): Promise<AddressLookupResult[]> {
  const searchQuery = query.toLowerCase().includes("tx") || query.toLowerCase().includes("texas")
    ? query
    : `${query}, Texas`;
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(searchQuery)}&lat=29.8&lon=-98.0&limit=6&lang=en`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "RoofChiefsPrototype/1.0 (https://www.roofchieftx.com)",
    },
    signal: AbortSignal.timeout(3800),
  });
  if (!res.ok) return [];

  const data = (await res.json()) as {
    features?: Array<{
      geometry?: { coordinates?: [number, number] };
      properties?: {
        osm_id?: number;
        name?: string;
        housenumber?: string;
        street?: string;
        city?: string;
        town?: string;
        county?: string;
        state?: string;
        postcode?: string;
        countrycode?: string;
      };
    }>;
  };

  const results: AddressLookupResult[] = [];
  for (const feature of data.features ?? []) {
    const props = feature.properties;
    const coords = feature.geometry?.coordinates;
    if (!props || !coords) continue;

    const stateStr = (props.state ?? "").toLowerCase();
    const isTexas = stateStr === "texas" || stateStr === "tx";
    const isUS = !props.countrycode || props.countrycode.toUpperCase() === "US";
    if (!isTexas || !isUS) continue;

    const streetParts = [props.housenumber, props.street].filter(Boolean).join(" ");
    const street = streetParts || props.name || query;
    const city = props.city || props.town || props.county || "San Antonio";
    const zip = props.postcode ?? "";
    const [lon, lat] = coords;

    results.push(
      formatResult(
        `photon-${props.osm_id ?? results.length}-${lat.toFixed(4)}`,
        street,
        city,
        "TX",
        zip,
        lat,
        lon,
        "osm"
      )
    );
  }

  return results.slice(0, 5);
}

async function queryNominatim(query: string): Promise<AddressLookupResult[]> {
  const searchQuery = query.toLowerCase().includes("tx") || query.toLowerCase().includes("texas")
    ? query
    : `${query}, Texas`;
  const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=us&q=${encodeURIComponent(
    searchQuery
  )}&limit=5`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "RoofChiefsPrototype/1.0 (https://www.roofchieftx.com)",
    },
    signal: AbortSignal.timeout(3800),
  });
  if (!res.ok) return [];

  const data = (await res.json()) as Array<{
    place_id: number;
    lat: string;
    lon: string;
    display_name: string;
    address?: {
      house_number?: string;
      road?: string;
      city?: string;
      town?: string;
      village?: string;
      state?: string;
      postcode?: string;
    };
  }>;

  return data
    .filter((item) => (item.address?.state ?? "").toLowerCase().includes("texas"))
    .map((item) => {
      const addr = item.address ?? {};
      const street =
        [addr.house_number, addr.road].filter(Boolean).join(" ") ||
        item.display_name.split(",")[0] ||
        query;
      const city = addr.city || addr.town || addr.village || "San Antonio";
      return formatResult(
        `nom-${item.place_id}`,
        street,
        city,
        "TX",
        addr.postcode ?? "",
        Number(item.lat),
        Number(item.lon),
        "osm"
      );
    })
    .slice(0, 5);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();

  if (query.length < 3) {
    return NextResponse.json({ results: [] });
  }

  try {
    const googleKey = process.env.GOOGLE_PLACES_API_KEY;
    if (googleKey) {
      const googleResults = await queryGooglePlaces(query, googleKey);
      if (googleResults.length > 0) {
        return NextResponse.json({ results: googleResults });
      }
    }

    const photonResults = await queryPhoton(query);
    if (photonResults.length > 0) {
      return NextResponse.json({ results: photonResults });
    }

    const nominatimResults = await queryNominatim(query);
    if (nominatimResults.length > 0) {
      return NextResponse.json({ results: nominatimResults });
    }
  } catch {
    // Gracefully fall back to curated Texas address matching
  }

  return NextResponse.json({ results: getCuratedFallback(query) });
}
