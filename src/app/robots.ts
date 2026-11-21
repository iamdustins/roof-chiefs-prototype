import type { MetadataRoute } from "next";
import { BRAND } from "@/data/roofChiefs";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin"],
      },
    ],
    sitemap: `${BRAND.domain}/sitemap.xml`,
  };
}
