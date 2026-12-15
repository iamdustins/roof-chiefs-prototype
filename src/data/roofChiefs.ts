export type BranchId = "san-antonio" | "austin" | "houston" | "cuero";
export type ServiceSlug = "roofing" | "solar" | "siding" | "gutters";

export interface BranchInfo {
  id: BranchId;
  city: string;
  name: string;
  shortLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  secondaryPhoneDisplay?: string;
  secondaryPhoneHref?: string;
  address?: string;
  serviceAreaLabel: string;
  lat: number;
  lon: number;
  mapsQuery: string;
  googleMapsUrl: string;
  googleReviewsUrl: string;
  neighborhoods: string[];
  stormZoneNote: string;
  localHeadline: string;
  localSummary: string;
  climateFocus: string[];
}

export interface ServiceInfo {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  tagline: string;
  heroHeadline: string;
  heroSubhead: string;
  startingEstimate: string;
  typicalRange: [number, number];
  defaultCalcAmount: number;
  image: string;
  imageAlt: string;
  highlights: string[];
  systems: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  branchId: BranchId;
  category: "Hail & Insurance" | "Roof Replacement" | "Commercial" | "Exteriors & Solar";
  rating: number;
  dateLabel: string;
  quote: string;
  projectTag: string;
}

export const BRAND = {
  name: "Roof Chiefs",
  legalName: "Roof Chiefs TX Inc.",
  domain: "https://www.roofchieftx.com",
  email: "office@roofchieftx.com",
  hqAddress: "7543 Grissom Rd, Suite 126, San Antonio, TX 78251",
  hqStreet: "7543 Grissom Rd, Suite 126",
  hqCity: "San Antonio",
  hqState: "TX",
  hqZip: "78251",
  primaryPhoneDisplay: "(210) 414-0128",
  primaryPhoneHref: "tel:+12104140128",
  officePhoneDisplay: "(210) 942-8162",
  officePhoneHref: "tel:+12109428162",
  leadership: ["Quantaa Jackson", "Pete Guerrero"],
  googleRating: 4.9,
  googleReviewCount: 84,
  social: {
    facebook: "https://www.facebook.com/roofchiefstx",
    instagram: "https://www.instagram.com/roofchiefstx",
    bbb: "https://www.bbb.org/",
    googleReviewsSearch:
      "https://www.google.com/search?q=Roof+Chiefs+TX+Inc+San+Antonio+Reviews",
  },
  hours: {
    weekday: "Mon – Fri: 8:00 AM – 8:00 PM",
    saturday: "Saturday: 8:00 AM – 5:00 PM",
    sunday: "Sunday: Closed (24/7 Emergency Storm Service Available)",
    timezone: "America/Chicago",
  },
  awards: [
    {
      title: "San Antonio Current Best Of",
      subtitle: "Voted Best Roofing • 2023, 2024 & 2026",
      badge: "3x Winner",
    },
    {
      title: "The Good Contractors List",
      subtitle: "$25,000 Workmanship Guarantee Per Job",
      badge: "$25K Backed",
    },
    {
      title: "BBB Accredited Business",
      subtitle: "A+ Rating • Zero Unresolved Complaints",
      badge: "A+ Rated",
    },
    {
      title: "Google Verified Reviews",
      subtitle: "4.9★ Average Across Texas Homeowners",
      badge: "4.9★ Rating",
    },
  ],
  commercialPartners: [
    {
      name: "Greystone Property Management",
      scope: "Multi-family roofing maintenance, storm inspections, and capital exterior replacements across Texas properties.",
    },
    {
      name: "Endura",
      scope: "Commercial roof restoration, leak diagnostics, and responsive preventative asset protection for commercial portfolios.",
    },
    {
      name: "Lincoln Property Company",
      scope: "Large-scale commercial roofing, drainage gutters, and rapid post-storm response delivered on tight property schedules.",
    },
  ],
};

export const BRANCHES: BranchInfo[] = [
  {
    id: "san-antonio",
    city: "San Antonio",
    name: "San Antonio HQ & Surrounding Areas",
    shortLabel: "San Antonio HQ",
    phoneDisplay: "(210) 414-0128",
    phoneHref: "tel:+12104140128",
    secondaryPhoneDisplay: "(210) 942-8162",
    secondaryPhoneHref: "tel:+12109428162",
    address: "7543 Grissom Rd, Suite 126, San Antonio, TX 78251",
    serviceAreaLabel: "Bexar County, Hill Country & I-35 Corridor",
    lat: 29.4694,
    lon: -98.6274,
    mapsQuery: "7543+Grissom+Rd+Suite+126+San+Antonio+TX+78251",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=7543+Grissom+Rd+Suite+126+San+Antonio+TX+78251",
    googleReviewsUrl:
      "https://www.google.com/search?q=Roof+Chiefs+7543+Grissom+Rd+San+Antonio+TX+reviews",
    neighborhoods: [
      "Stone Oak",
      "Alamo Heights",
      "Helotes",
      "Boerne",
      "Leon Valley",
      "New Braunfels",
      "Schertz",
      "Westover Hills",
    ],
    stormZoneNote: "Bexar County & Hill Country Hail Corridor — Class 4 Impact & UV Systems Recommended",
    localHeadline: "San Antonio's 3x Best-Voted Roofing & Exterior Team",
    localSummary:
      "Headquartered on Grissom Rd, our San Antonio crews specialize in severe hail restoration, standing-seam metal roofs, and full exterior protection built for South Texas heat.",
    climateFocus: [
      "Spring & summer hailstorm damage documentation & insurance adjuster walk-throughs",
      "100°F+ UV & radiant attic heat reduction via ridge ventilation and cool-roof profiles",
      "Class 4 impact-resistant architectural shingles that qualify for Texas insurance discounts",
    ],
  },
  {
    id: "austin",
    city: "Austin",
    name: "Austin & Central Texas",
    shortLabel: "Austin",
    phoneDisplay: "(512) 361-1778",
    phoneHref: "tel:+15123611778",
    secondaryPhoneDisplay: "(210) 414-0128",
    secondaryPhoneHref: "tel:+12104140128",
    serviceAreaLabel: "Travis, Williamson & Hays Counties",
    lat: 30.2672,
    lon: -97.7431,
    mapsQuery: "Austin+TX",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Austin+TX+roofing",
    googleReviewsUrl:
      "https://www.google.com/search?q=Roof+Chiefs+Austin+TX+reviews",
    neighborhoods: [
      "Round Rock",
      "Cedar Park",
      "Lakeway",
      "Georgetown",
      "Pflugerville",
      "Dripping Springs",
      "Kyle",
      "Buda",
    ],
    stormZoneNote: "Central Texas Severe Hail & Wind Belt — Metal & Solar-Ready Roof Assemblies",
    localHeadline: "Modern Roofing, Solar & Exteriors for Greater Austin",
    localSummary:
      "From Hill Country standing-seam metal roofs in Lakeway to roof-plus-solar installations in Round Rock and South Austin, we engineer clean exteriors backed by a $25,000 guarantee.",
    climateFocus: [
      "Roof-integrated monocrystalline solar readiness with leak-proof flashing warranties",
      "Standing-seam metal and Class 4 shingles built for Central Texas hailstorms",
      "Seamless oversized gutters engineered for Austin flash-flood downpours",
    ],
  },
  {
    id: "houston",
    city: "Houston",
    name: "Houston & Greater Gulf Coast",
    shortLabel: "Houston",
    phoneDisplay: "(713) 584-8064",
    phoneHref: "tel:+17135848064",
    serviceAreaLabel: "Harris, Fort Bend & Montgomery Counties",
    lat: 29.7604,
    lon: -95.3698,
    mapsQuery: "Houston+TX",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Houston+TX+roofing",
    googleReviewsUrl:
      "https://www.google.com/search?q=Roof+Chiefs+Houston+TX+reviews",
    neighborhoods: [
      "Katy",
      "Sugar Land",
      "The Woodlands",
      "Pearland",
      "Cypress",
      "Spring",
      "Memorial",
      "Clear Lake",
    ],
    stormZoneNote: "Gulf Coast High-Wind & Tropical Downpour Zone — 130 MPH Uplift-Rated Assemblies",
    localHeadline: "High-Wind & Heavy-Rain Roofing Across Greater Houston",
    localSummary:
      "Gulf Coast homes and commercial buildings demand sealed decking, wind-uplift fastening, fiber-cement siding, and high-capacity drainage built for tropical storms and humidity.",
    climateFocus: [
      "High-wind 6-nail architectural shingle patterns & sealed ice-and-water valley membranes",
      "James Hardie-style fiber-cement siding that resists Houston humidity, rot, and termites",
      "Commercial flat/TPO roofs and 6-inch seamless gutters built for torrential rain",
    ],
  },
  {
    id: "cuero",
    city: "Cuero",
    name: "Cuero & Golden Crescent",
    shortLabel: "Cuero / Golden Crescent",
    phoneDisplay: "(361) 243-8180",
    phoneHref: "tel:+13612438180",
    serviceAreaLabel: "DeWitt, Victoria, Lavaca & Gonzales Counties",
    lat: 29.0919,
    lon: -97.2891,
    mapsQuery: "Cuero+TX",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cuero+TX+roofing",
    googleReviewsUrl:
      "https://www.google.com/search?q=Roof+Chiefs+Cuero+TX+reviews",
    neighborhoods: [
      "Cuero",
      "Victoria",
      "Yoakum",
      "Gonzales",
      "Edna",
      "Yorktown",
      "Port Lavaca",
      "Hallettsville",
    ],
    stormZoneNote: "Golden Crescent Ranch, Metal Roof & Coastal Wind Corridor",
    localHeadline: "Dependable Roofing & Metal Systems in Cuero & the Golden Crescent",
    localSummary:
      "Serving residential homes, historic properties, ranches, and commercial facilities across Cuero and Victoria with honest inspections, metal roofing, and fast storm response.",
    climateFocus: [
      "Standing-seam & exposed-fastener metal roofs ideal for South Texas ranches and homes",
      "Dedicated Golden Crescent phone support directly at (361) 243-8180",
      "24/7 emergency tarping and storm restoration when severe weather rolls inland",
    ],
  },
];

export const SERVICES: ServiceInfo[] = [
  {
    slug: "roofing",
    name: "Roofing Services",
    shortName: "Roofing",
    tagline: "Hail Restoration • Class 4 Shingles • Standing-Seam Metal • Commercial TPO",
    heroHeadline: "Texas-Engineered Roofing Built for Hail, High Wind & 100°F+ Heat",
    heroSubhead:
      "Whether your roof took storm damage last night or it's simply time for a long-term upgrade, Roof Chiefs delivers photo-documented inspections, fast 1-day residential installs, and commercial flat-roof expertise.",
    startingEstimate: "$198/mo est. or insurance deductible",
    typicalRange: [8500, 26500],
    defaultCalcAmount: 14500,
    image: "/images/after-new-roof.jpg",
    imageAlt: "Newly installed Class 4 architectural shingle roof in Texas",
    seoTitle: "Roofing Services | Storm Damage, Metal & Shingle Roofs | Roof Chiefs TX",
    seoDescription:
      "3x voted Best Roofing in San Antonio. Roof repair, Class 4 hail-resistant replacements, standing-seam metal, and commercial roofing across San Antonio, Austin, Houston, and Cuero.",
    highlights: [
      "Free drone & hands-on roof inspection with photo damage report",
      "Insurance claim documentation & adjuster walk-through support",
      "Class 4 impact-resistant shingles & 24-gauge standing-seam metal",
      "Full property tarping, magnetic nail sweep & $25,000 workmanship guarantee",
    ],
    systems: [
      {
        title: "Class 4 Architectural Shingles",
        detail:
          "Impact-rated asphalt systems designed to resist Texas hail bruising, uplift winds up to 130 MPH, and intense UV granule loss.",
      },
      {
        title: "Standing-Seam & Metal Roofing",
        detail:
          "Concealed-fastener steel panels offering 40–50+ year longevity, radiant heat reflection, and lower summer cooling bills.",
      },
      {
        title: "Storm Damage & Emergency Repair",
        detail:
          "24/7 leak response, wind-torn ridge replacement, pipe boot sealing, flashing restoration, and hail claim photo verification.",
      },
      {
        title: "Commercial TPO & Multi-Family",
        detail:
          "Energy-reflective flat roof membranes, preventative maintenance, and portfolio scheduling trusted by Greystone, Endura & Lincoln Property.",
      },
    ],
    faqs: [
      {
        question: "How do I know if Texas hail actually damaged my roof?",
        answer:
          "Hail damage isn't always visible from your driveway—impacts bruise the fiberglass mat underneath granules and loosen seal strips. We provide a free top-down inspection with timestamped photos so you see exactly what we see before making any call to your insurer.",
      },
      {
        question: "How long does a typical Texas residential roof replacement take?",
        answer:
          "Most single-family shingle replacements are torn off, inspected down to the decking, upgraded with synthetic underlayment and ridge ventilation, and finished with a magnetic nail sweep in 1 to 2 days.",
      },
      {
        question: "Will Class 4 shingles lower my homeowners insurance premium?",
        answer:
          "Many Texas insurance carriers offer meaningful annual premium credits for UL 2218 Class 4 impact-resistant roofs. We provide all manufacturer certification paperwork needed for your policy discount.",
      },
    ],
  },
  {
    slug: "solar",
    name: "Solar Panel Services",
    shortName: "Solar",
    tagline: "Roof-First Solar Integration • High-Efficiency Panels • Texas Grid Rebates",
    heroHeadline: "One Contractor for Your Roof & Solar — Zero Finger-Pointing",
    heroSubhead:
      "Most solar companies bolt racks onto aging roofs without understanding roof waterproofing. Roof Chiefs handles both your roof integrity and monocrystalline solar installation under one roof warranty.",
    startingEstimate: "$245/mo est. before federal tax incentives",
    typicalRange: [16000, 38000],
    defaultCalcAmount: 26000,
    image: "/images/texas-solar-siding.jpg",
    imageAlt: "Modern Texas home with sleek black rooftop solar panels and dark bronze gutters",
    seoTitle: "Solar Panel Installation & Roof Integration | Roof Chiefs TX",
    seoDescription:
      "Protect your roof warranty while slashing Texas summer electric bills. Seamless roof + solar installation across San Antonio, Austin, Houston, and Cuero.",
    highlights: [
      "Waterproof flashed roof mounts installed by licensed Texas roofers",
      "Roof + solar bundling avoids paying twice for tear-off and re-install later",
      "Custom shade & Texas sun-hour production modeling for your exact address",
      "Clean all-black low-profile arrays engineered for HOA approval",
    ],
    systems: [
      {
        title: "New Roof + Solar Bundle",
        detail:
          "Replace aging shingles and install solar simultaneously so every penetration is flashed right the first time and warranties align.",
      },
      {
        title: "Solar Detach & Reset (R&R)",
        detail:
          "Need a hail-damaged roof replaced underneath existing panels? Our crew safely detaches, stores, and re-commissions your array.",
      },
      {
        title: "Battery Backup & Monitoring",
        detail:
          "Pair high-efficiency solar panels with whole-home battery readiness and real-time production tracking for Texas peak-summer outages.",
      },
    ],
    faqs: [
      {
        question: "Should I replace an older roof before installing solar panels?",
        answer:
          "Yes—if your roof is over 10–12 years old, bundling a fresh roof with solar saves thousands in future panel detach-and-reset labor when the shingles wear out.",
      },
      {
        question: "Do solar panels survive Texas hailstorms?",
        answer:
          "Tier-1 tempered solar glass is tested against hail impact, and we engineer mounting layouts and clean conduit runs built for Texas weather.",
      },
    ],
  },
  {
    slug: "siding",
    name: "Siding Services",
    shortName: "Siding",
    tagline: "Fiber-Cement • Moisture Barrier • Trim Restoration • Curb Appeal Upgrades",
    heroHeadline: "Durable Texas Exterior Siding Built for Heat, Humidity & Storms",
    heroSubhead:
      "Make your residential or commercial property look sharper while sealing out moisture, pests, and radiant heat with modern siding and weather-barrier systems.",
    startingEstimate: "$165/mo est. with flexible financing",
    typicalRange: [7500, 22000],
    defaultCalcAmount: 13500,
    image: "/images/texas-solar-siding.jpg",
    imageAlt: "Fresh light-neutral horizontal fiber-cement siding on a Texas home",
    seoTitle: "Exterior Siding Installation & Replacement | Roof Chiefs TX",
    seoDescription:
      "Upgrade residential or commercial siding with moisture-resistant fiber-cement, engineered wood, and soffit/fascia restoration from Roof Chiefs in Texas.",
    highlights: [
      "Fixes warped, hail-cracked, or sun-faded exterior planks & fascia",
      "Moisture-barrier house wrap & insulated sheathing lowers AC load",
      "Pest, rot, and fire-resistant fiber-cement siding options",
      "Color-matched trim, soffits, and seamless gutter coordination",
    ],
    systems: [
      {
        title: "Fiber-Cement Lap & Board-and-Batten",
        detail:
          "Crisp architectural shadow lines that withstand Texas sun expansion and Gulf Coast humidity without warping or splitting.",
      },
      {
        title: "Soffit, Fascia & Eave Repair",
        detail:
          "Eliminate rotted roof eaves, improve attic intake airflow, and stop squirrels or birds from entering your roofline.",
      },
      {
        title: "Storm & Hail Exterior Restoration",
        detail:
          "Coordinate siding, window wraps, and roof replacement seamlessly under one insurance scope and project manager.",
      },
    ],
    faqs: [
      {
        question: "Can you fix rotten fascia or soffits at the same time as my roof?",
        answer:
          "Yes! Replacing compromised fascia boards and vents while your roofline is open guarantees clean edges for new drip-edge flashing and gutters.",
      },
    ],
  },
  {
    slug: "gutters",
    name: "Gutter Services",
    shortName: "Gutters",
    tagline: "Custom 5\" & 6\" Seamless Gutters • Leaf Guards • Foundation Protection",
    heroHeadline: "Protect Your Texas Foundation From Downpours & Clay Soil Shifting",
    heroSubhead:
      "Texas clay soils swell and crack slabs when roof runoff pools at your perimeter. We custom-extrude heavy-gauge seamless gutters on-site to fit your home's exact roofline.",
    startingEstimate: "$49/mo est. or bundled with roof upgrade",
    typicalRange: [1800, 5800],
    defaultCalcAmount: 5000,
    image: "/images/hero-texas-roof.jpg",
    imageAlt: "Clean roofline with dark bronze seamless gutters on a Texas limestone home",
    seoTitle: "Seamless Gutter Installation & Guards | Roof Chiefs TX",
    seoDescription:
      "Custom 5-inch and 6-inch seamless gutters, oversized downspouts, and gutter guards protecting Texas foundations in San Antonio, Austin, Houston, and Cuero.",
    highlights: [
      "Extruded on-site from continuous .032-gauge aluminum with zero mid-run leaks",
      "6-inch commercial-capacity profiles handle sudden Texas cloudbursts",
      "20+ architectural colors matched to dark bronze, charcoal, or trim",
      "Optional micro-mesh leaf guards keep live oak leaves out",
    ],
    systems: [
      {
        title: "6-Inch High-Capacity Seamless Gutters",
        detail:
          "Handles 40% more water volume than standard builder-grade 5-inch gutters—ideal for metal roofs and steep valleys.",
      },
      {
        title: "Live-Oak Leaf Guard Protection",
        detail:
          "Micro-mesh stainless screens block Texas live-oak tassels, pine needles, and roof granules while keeping water flowing freely.",
      },
      {
        title: "Oversized 3x4 Downspouts & Extensions",
        detail:
          "Channel thousands of gallons of storm runoff safely away from slab foundations, patios, and flower beds.",
      },
    ],
    faqs: [
      {
        question: "Why do Texas homeowners upgrade to 6-inch gutters?",
        answer:
          "Texas storms drop inches of rain in minutes—especially off metal roofs or large valleys. Oversized 6-inch gutters with 3x4 downspouts prevent waterfall spillover near your foundation.",
      },
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Mrs. Margaret H.",
    city: "San Antonio, TX",
    branchId: "san-antonio",
    category: "Hail & Insurance",
    rating: 5,
    dateLabel: "Verified Homeowner",
    quote:
      "Mr. Jackson was very professional and knew everything about the process from the insurance company. He even got them to replace my rotten 1x2 boards for me. Great customer service.",
    projectTag: "Storm Claim & Decking",
  },
  {
    id: "rev-2",
    author: "Carlos & Elena M.",
    city: "San Antonio, TX",
    branchId: "san-antonio",
    category: "Roof Replacement",
    rating: 5,
    dateLabel: "Verified Homeowner",
    quote:
      "The crew showed up right on schedule, found the exact source of our leak, repaired interior sheetrock, replaced damaged decking, and ran magnets across the entire yard afterward. Spotless cleanup.",
    projectTag: "Leak Repair & Full Replace",
  },
  {
    id: "rev-3",
    author: "Devon R.",
    city: "Round Rock / Austin, TX",
    branchId: "austin",
    category: "Exteriors & Solar",
    rating: 5,
    dateLabel: "Verified Homeowner",
    quote:
      "We wanted new Class 4 shingles before putting solar panels on so we wouldn't pay to pull them off later. Roof Chiefs coordinated the roof, seamless gutters, and solar flashing as one clean job.",
    projectTag: "Class 4 Shingles + Solar",
  },
  {
    id: "rev-4",
    author: "Endura Commercial Team",
    city: "San Antonio & Central TX",
    branchId: "san-antonio",
    category: "Commercial",
    rating: 5,
    dateLabel: "Commercial Partner",
    quote:
      "During our projects working with Endura properties, Roof Chiefs delivered clear inspection documentation, fast tenant-safe scheduling, and dependable workmanship across commercial rooflines.",
    projectTag: "Commercial Portfolio",
  },
  {
    id: "rev-5",
    author: "Travis K.",
    city: "Katy / Houston, TX",
    branchId: "houston",
    category: "Hail & Insurance",
    rating: 5,
    dateLabel: "Verified Homeowner",
    quote:
      "After high winds ripped off ridge shingles and damaged our fascia, Pete's crew tarped it the same afternoon and walked the adjuster through every photo. Zero stress from start to finish.",
    projectTag: "Wind Restoration & Fascia",
  },
  {
    id: "rev-6",
    author: "Sandra L.",
    city: "Cuero, TX",
    branchId: "cuero",
    category: "Roof Replacement",
    rating: 5,
    dateLabel: "Verified Homeowner",
    quote:
      "Our standing-seam metal roof transformed the house and kept our attic noticeably cooler all August. Honest pricing, local crew, and backed by the $25,000 Good Contractors Guarantee.",
    projectTag: "Standing-Seam Metal",
  },
];

export function getBranchById(id?: string | null): BranchInfo {
  return BRANCHES.find((b) => b.id === id) ?? BRANCHES[0];
}

export function getServiceBySlug(slug?: string | null): ServiceInfo {
  return SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];
}

export function isBranchOpenNow(now = new Date()): {
  isOpen: boolean;
  label: string;
  detail: string;
} {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const day = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
    const timeVal = hour + minute / 60;

    if (day === "Sun") {
      return {
        isOpen: false,
        label: "24/7 Emergency Line Active",
        detail: "Office opens Mon 8:00 AM CT",
      };
    }
    if (day === "Sat") {
      const openSat = timeVal >= 8 && timeVal < 17;
      return {
        isOpen: openSat,
        label: openSat ? "Open Today • Until 5 PM CT" : "24/7 Emergency Line Active",
        detail: openSat ? "San Antonio, Austin, Houston & Cuero" : "Sat 8 AM – 5 PM CT",
      };
    }
    const openWeekday = timeVal >= 8 && timeVal < 20;
    return {
      isOpen: openWeekday,
      label: openWeekday ? "Open Now • Until 8 PM CT" : "24/7 Emergency Line Active",
      detail: openWeekday ? "Same-day storm checks available" : "Opens 8:00 AM CT",
    };
  } catch {
    return {
      isOpen: true,
      label: "Mon–Fri 8 AM–8 PM CT",
      detail: "24/7 Emergency Storm Service",
    };
  }
}

export function haversineMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function matchNearestBranch(
  lat?: number | null,
  lon?: number | null,
  cityText?: string,
  zipText?: string
): BranchInfo {
  const haystack = `${cityText ?? ""} ${zipText ?? ""}`.toLowerCase();
  if (
    haystack.includes("austin") ||
    haystack.includes("round rock") ||
    haystack.includes("cedar park") ||
    haystack.includes("lakeway") ||
    haystack.includes("georgetown") ||
    (zipText ?? "").startsWith("787") ||
    (zipText ?? "").startsWith("786")
  ) {
    if (!haystack.includes("new braunfels") && !haystack.includes("boerne")) {
      return getBranchById("austin");
    }
  }
  if (
    haystack.includes("houston") ||
    haystack.includes("katy") ||
    haystack.includes("sugar land") ||
    haystack.includes("pearland") ||
    haystack.includes("woodlands") ||
    haystack.includes("cypress") ||
    (zipText ?? "").startsWith("770") ||
    (zipText ?? "").startsWith("774") ||
    (zipText ?? "").startsWith("773")
  ) {
    return getBranchById("houston");
  }
  if (
    haystack.includes("cuero") ||
    haystack.includes("victoria") ||
    haystack.includes("yoakum") ||
    haystack.includes("gonzales") ||
    haystack.includes("edna") ||
    haystack.includes("77954") ||
    (zipText ?? "").startsWith("779")
  ) {
    return getBranchById("cuero");
  }

  if (typeof lat === "number" && typeof lon === "number" && !Number.isNaN(lat) && !Number.isNaN(lon)) {
    let closest = BRANCHES[0];
    let minDist = Infinity;
    for (const branch of BRANCHES) {
      const dist = haversineMiles(lat, lon, branch.lat, branch.lon);
      if (dist < minDist) {
        minDist = dist;
        closest = branch;
      }
    }
    return closest;
  }

  return getBranchById("san-antonio");
}

// Add calendar days to the Chicago date, independent of the browser zone and DST.
export function chicagoDate(daysAhead = 0, now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Chicago",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
  const date = new Date(today + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + daysAhead);
  return date.toISOString().slice(0, 10);
}
