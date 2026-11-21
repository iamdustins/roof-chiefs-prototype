import { BRAND, BRANCHES } from "@/data/roofChiefs";

interface JsonLdSchemaProps {
  faqs?: { question: string; answer: string }[];
  pageTitle?: string;
  pageUrl?: string;
}

export function JsonLdSchema({
  faqs,
  pageTitle,
  pageUrl = BRAND.domain,
}: JsonLdSchemaProps) {
  const contractorSchema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${BRAND.domain}/#organization`,
    name: BRAND.legalName,
    alternateName: BRAND.name,
    url: BRAND.domain,
    logo: `${BRAND.domain}/images/roof-chiefs-logo.jpg`,
    image: `${BRAND.domain}/images/hero-texas-roof.jpg`,
    email: BRAND.email,
    telephone: BRAND.primaryPhoneDisplay,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.hqStreet,
      addressLocality: BRAND.hqCity,
      addressRegion: BRAND.hqState,
      postalCode: BRAND.hqZip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 29.4694,
      longitude: -98.6274,
    },
    areaServed: BRANCHES.map((branch) => ({
      "@type": "City",
      name: `${branch.city}, TX`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BRAND.googleRating,
      reviewCount: BRAND.googleReviewCount,
      bestRating: 5,
    },
    sameAs: [BRAND.social.facebook, BRAND.social.instagram],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: pageTitle ?? `${BRAND.name} | Texas Roofing, Solar, Siding & Gutters`,
    url: pageUrl,
  };

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contractorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
