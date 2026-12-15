import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "./globals.css";
import { BRAND } from "@/data/roofChiefs";
import { LeadProvider } from "@/components/LeadContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChiefAiDrawer } from "@/components/ChiefAiDrawer";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "Roofing Contractor in San Antonio, Austin, Houston & Cuero | Roof Chiefs TX",
    template: "%s | Roof Chiefs TX",
  },
  description:
    "3x voted San Antonio Current Best Roofing (2023, 2024 & 2026). Hail storm restoration, Class 4 shingles, standing-seam metal, solar, siding, and seamless gutters backed by a $25,000 guarantee.",
  openGraph: {
    type: "website",
    siteName: BRAND.legalName,
    title: "Roof Chiefs TX | Texas Roofing, Storm Claims, Solar & Exteriors",
    description:
      "4.9★ Google Rated • BBB A+ • $25,000 Good Contractors Guarantee. Free drone & hands-on inspections across San Antonio, Austin, Houston, and Cuero.",
    images: [
      {
        url: "/images/hero-texas-roof.jpg",
        width: 1408,
        height: 768,
        alt: "Upscale Texas Hill Country limestone home with charcoal standing-seam metal roof by Roof Chiefs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roof Chiefs TX | Texas Roofing, Solar, Siding & Gutters",
    description:
      "Free drone inspections & flexible financing across San Antonio, Austin, Houston, and Cuero.",
    images: ["/images/hero-texas-roof.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <JsonLdSchema />
        <LeadProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTopButton />
          <ChiefAiDrawer />
        </LeadProvider>
      </body>
    </html>
  );
}
