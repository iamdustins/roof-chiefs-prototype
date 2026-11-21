import type { MetadataRoute } from "next";
import { BRAND, BRANCHES, SERVICES } from "@/data/roofChiefs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BRAND.domain;
  const now = new Date();

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/financing`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SERVICES.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...BRANCHES.map((branch) => ({
      url: `${base}/locations/${branch.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
