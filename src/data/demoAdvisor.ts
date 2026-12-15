import { BRANCHES, getBranchById } from "./roofChiefs";

interface SuggestedAction {
  label: string;
  action: "scroll_funnel" | "goto_financing" | "call_branch";
  payload?: string;
}

export function buildSmartFallbackReply(
  userText: string,
  branchId?: string,
): { reply: string; suggestedActions: SuggestedAction[] } {
  const q = userText.toLowerCase();
  const branch = getBranchById(branchId);

  if (
    q.includes("hail") ||
    q.includes("storm") ||
    q.includes("insurance") ||
    q.includes("claim")
  ) {
    return {
      reply: `After a Texas hail or wind storm, avoid calling your insurance company blindly before knowing what's up there. Roof Chiefs performs a **free photo-documented drone & hands-on inspection** (checking hail bruising, soft metals, ridge caps, and flashing) and meets directly with your adjuster so legitimate damage isn't overlooked.\n\nIf you're near **${branch.city}**, our crew can usually inspect within 24 hours — backed by our **$25,000 Good Contractors Guarantee**.`,
      suggestedActions: [
        {
          label: "Request Free Hail Inspection",
          action: "scroll_funnel",
          payload: "roofing",
        },
        {
          label: `Call ${branch.shortLabel}: ${branch.phoneDisplay}`,
          action: "call_branch",
          payload: branch.phoneHref,
        },
      ],
    };
  }

  if (
    q.includes("metal") ||
    q.includes("shingle") ||
    q.includes("class 4") ||
    q.includes("heat")
  ) {
    return {
      reply: `In Texas heat and hail alleys, two systems stand out:\n• **Class 4 Impact-Resistant Shingles ($8.5K–$18K avg):** Best storm-claim value, 130 MPH wind ratings, and many Texas insurers give annual premium discounts.\n• **24-Gauge Standing-Seam Metal ($18K–$32K+ avg):** Lasts 40–50+ years, reflects brutal radiant heat to cut summer AC load, and shrugs off high wind.\n\nWant us to compare both options right on your roofline during a free measurement?`,
      suggestedActions: [
        {
          label: "Schedule Material Comparison",
          action: "scroll_funnel",
          payload: "roofing",
        },
        { label: "Estimate Monthly Payments", action: "goto_financing" },
      ],
    };
  }

  if (q.includes("solar") || q.includes("panel")) {
    return {
      reply: `Never bolt solar onto a roof that only has 5–8 years left on its shingles—you'd pay thousands later just to detach and reset the panels. Because Roof Chiefs handles **both your roof and monocrystalline solar installation**, we flash every mount like a licensed roofer and unify your protection.\n\nWe also handle **Solar Detach & Reset (R&R)** if hail hits an existing solar roof.`,
      suggestedActions: [
        {
          label: "Request Roof + Solar Quote",
          action: "scroll_funnel",
          payload: "solar",
        },
        { label: "See Solar Financing Estimator", action: "goto_financing" },
      ],
    };
  }

  if (
    q.includes("financ") ||
    q.includes("payment") ||
    q.includes("month") ||
    q.includes("cost") ||
    q.includes("price")
  ) {
    return {
      reply: `Yes—Roof Chiefs offers flexible monthly financing for roof replacements, metal upgrades, solar bundles, siding, and gutters, including **12-month same-as-cash style promotional options** and multi-year fixed payment plans (often starting around **$140–$220/mo** depending on roof size and credit approval).\n\nChecking options won't lock you in, and every inspection comes with a clear written scope.`,
      suggestedActions: [
        { label: "Open Financing Calculator", action: "goto_financing" },
        {
          label: "Request Free Written Estimate",
          action: "scroll_funnel",
          payload: "roofing",
        },
      ],
    };
  }

  if (
    q.includes("leak") ||
    q.includes("emergenc") ||
    q.includes("tarp") ||
    q.includes("today") ||
    q.includes("hour")
  ) {
    return {
      reply: `Active leaks don't wait for Monday. Our regular hours are **Mon–Fri 8 AM–8 PM** and **Sat 8 AM–5 PM CT**, and we keep **24/7 emergency storm & tarping dispatch** ready.\n\nReach your nearest Texas line directly:\n${BRANCHES.map(
        (b) => `• **${b.shortLabel}:** ${b.phoneDisplay}`,
      ).join("\n")}`,
      suggestedActions: [
        {
          label: `Call ${branch.shortLabel}: ${branch.phoneDisplay}`,
          action: "call_branch",
          payload: branch.phoneHref,
        },
        {
          label: "Request Urgent Inspection",
          action: "scroll_funnel",
          payload: "roofing",
        },
      ],
    };
  }

  if (q.includes("gutter") || q.includes("siding")) {
    return {
      reply: `Texas clay soil swells and shifts when roof runoff dumps right beside your slab. We custom-extrude **6-inch seamless aluminum gutters** on-site (plus live-oak leaf guards) and install durable **fiber-cement siding & soffit/fascia repairs** built to handle 100°F summers and Gulf humidity.`,
      suggestedActions: [
        {
          label: "Book Gutter or Siding Quote",
          action: "scroll_funnel",
          payload: q.includes("gutter") ? "gutters" : "siding",
        },
        { label: "Estimate Monthly Payments", action: "goto_financing" },
      ],
    };
  }

  return {
    reply: `I'm **Chief AI**, your Roof Chiefs Texas advisor! I can help you compare **Class 4 shingles vs. standing-seam metal**, understand **Texas hail & insurance claims**, plan a **roof + solar bundle**, or check **monthly financing**.\n\nWe're **3x voted San Antonio Current Best Roofing** (2023, 2024, 2026) and serve **San Antonio, Austin, Houston, and Cuero**—backed by a **$25,000 Good Contractors Guarantee**. What kind of project are you looking at?`,
    suggestedActions: [
      {
        label: "Request Free Inspection",
        action: "scroll_funnel",
        payload: "roofing",
      },
      { label: "Try Financing Calculator", action: "goto_financing" },
    ],
  };
}
