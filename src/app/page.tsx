import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  CloudHail,
  Droplets,
  FileCheck2,
  Hammer,
  Layers,
  ShieldCheck,
  Star,
  Sun,
} from "lucide-react";
import { BRAND, SERVICES } from "@/data/roofChiefs";
import { AddressLookupHeroWidget } from "@/components/AddressLookupHeroWidget";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { GoogleBranchHub } from "@/components/GoogleBranchHub";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { SmartLeadFunnel } from "@/components/SmartLeadFunnel";
import { HeroCtaButtons } from "@/components/HeroCtaButtons";

const SERVICE_ICONS = {
  roofing: Hammer,
  solar: Sun,
  siding: Layers,
  gutters: Droplets,
} as const;

const CLAIM_STEPS = [
  {
    step: "01",
    title: "Free Photo & Drone Audit",
    detail:
      "We inspect shingles, valleys, vents, flashing, and gutters—delivering crisp timestamped proof before you ever call your carrier.",
    icon: Camera,
  },
  {
    step: "02",
    title: "Adjuster Meeting On-Site",
    detail:
      "Our specialists walk your roof alongside your insurance adjuster so legitimate hail bruising and code-required upgrades aren't missed.",
    icon: FileCheck2,
  },
  {
    step: "03",
    title: "1–2 Day Certified Install",
    detail:
      "Tear-off to the decking, synthetic underlayment, Class 4 shingles or standing-seam metal, plus a full magnetic nail sweep.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "$25,000 Peace of Mind",
    detail:
      "Backed by manufacturer material warranties, our workmanship warranty, and The Good Contractors List $25,000 guarantee.",
    icon: Award,
  },
];

const BENTO_SPAN: Record<string, string> = {
  roofing: "lg:col-span-7 min-h-[360px] sm:min-h-[400px]",
  solar: "lg:col-span-5 min-h-[360px] sm:min-h-[400px]",
  siding: "lg:col-span-6 min-h-[320px] sm:min-h-[350px]",
  gutters: "lg:col-span-6 min-h-[320px] sm:min-h-[350px]",
};

export default function HomePage() {
  return (
    <div className="ambient-canvas">
      {/* 1. EDITORIAL GLASS HERO */}
      <section className="relative overflow-hidden bg-[#061326] text-white">
        <img
          src="/images/hero-texas-roof.jpg"
          alt="Texas Hill Country limestone home with charcoal standing-seam metal roof installed by Roof Chiefs"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/92 via-[#0A1F3C]/72 to-[#061326]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/70 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold text-orange-200 shadow-sm">
                <Award className="w-4 h-4 text-[#EA580C]" />
                <span>
                  3x Voted San Antonio Current Best Roofing (2023, 2024 &amp; 2026)
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold uppercase tracking-tight leading-[1.01] text-white drop-shadow-sm">
                Texas Roofing Built For{" "}
                <span className="text-[#FB923C]">Hail, Heat</span> &amp; 40-Year
                Curb Appeal
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                From emergency hail restoration and insurance claim walkthroughs
                to standing-seam metal, solar integration, siding, and seamless
                gutters—protect your property across{" "}
                <strong className="text-white">
                  San Antonio, Austin, Houston, and Cuero
                </strong>
                .
              </p>

              {/* Unboxed Trust Strip Divided by Refractive Glass Hairlines */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm font-semibold text-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  4.9★ Google Rating
                </span>
                <span aria-hidden="true" className="glass-divider-v-dark h-4" />
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  $25,000 Workmanship Guarantee
                </span>
                <span aria-hidden="true" className="glass-divider-v-dark h-4" />
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-300" />
                  BBB A+ Accredited
                </span>
              </div>

              <HeroCtaButtons />
            </div>

            {/* Hero Right Smoked-Glass Address Lookup */}
            <div className="lg:col-span-5">
              <AddressLookupHeroWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOATING FROSTED-GLASS AWARDS STRIP (Divided Only by Glass Hairlines) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 sm:-mt-9">
        <div className="glass-pane rounded-3xl px-6 py-5 sm:px-8 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-5 lg:gap-6 items-center">
            {BRAND.awards.map((item, idx) => (
              <React.Fragment key={item.title}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold uppercase text-[#0A1F3C] leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#C2410C] border border-orange-500/20">
                    {item.badge}
                  </span>
                </div>
                {idx < BRAND.awards.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block glass-divider-v h-10 my-auto"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC EDITORIAL GLASS BENTO SERVICES */}
      <section className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Complete Exterior Protection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-[#0A1F3C] mt-1">
                One Trusted Texas Crew. Four Core Trades.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              No finger-pointing between roofers, solar crews, and gutter
              installers—every project stands behind one unified warranty.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {SERVICES.map((srv) => {
              const Icon = SERVICE_ICONS[srv.slug];
              const spanClass = BENTO_SPAN[srv.slug] ?? "lg:col-span-6 min-h-[340px]";
              return (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className={`${spanClass} group relative rounded-3xl overflow-hidden shadow-[0_24px_56px_-22px_rgba(10,31,60,0.3)] border border-white/75 flex flex-col justify-end transition-transform hover:-translate-y-1`}
                >
                  <img
                    src={srv.image}
                    alt={srv.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/90 via-[#061326]/25 to-transparent" />

                  {/* Top Left Floating Tag */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white text-[#0A1F3C] text-xs font-bold shadow-md">
                    <Icon className="w-3.5 h-3.5 text-[#EA580C]" />
                    {srv.shortName}
                  </span>

                  {/* Bottom Translucent Smoked-Glass Lens Overlay */}
                  <div className="relative m-3 sm:m-4 rounded-2xl bg-[#0A1F3C]/65 backdrop-blur-xl border border-white/25 p-5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white group-hover:text-orange-300 transition-colors">
                          {srv.name}
                        </h3>
                        <p className="text-xs text-slate-200 mt-0.5">
                          {srv.tagline}
                        </p>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-[#EA580C] border border-white/20 flex items-center justify-center shrink-0 transition-colors">
                        <ArrowRight className="w-4 h-4 text-white" />
                      </span>
                    </div>

                    <div className="glass-divider-h-dark" />

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-200 line-clamp-1">
                        {srv.highlights[0]}
                      </span>
                      <span className="font-bold text-orange-300 shrink-0">
                        {srv.startingEstimate}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* 4. INTERACTIVE BEFORE & AFTER SHOWCASE (Unboxed Left Copy + Glass Bezel Slider) */}
      <section className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Interactive Storm Transformation
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-[#0A1F3C] leading-tight mt-1">
                  See The Roof Chiefs Difference Up Close
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  Slide across a real-style Texas hail restoration—from bruised,
                  granule-stripped shingles to crisp Class 4 impact-resistant
                  architectural shingles with dark bronze seamless gutters.
                </p>
              </div>

              <div className="glass-divider-h" />

              <div className="space-y-4 pl-4 border-l-2 border-[#EA580C]/40">
                <div>
                  <p className="text-sm font-bold text-[#0A1F3C]">
                    Potential Texas Class 4 Insurance Credits
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    UL 2218 impact-rated shingles help resist future hail bruising
                    and often qualify homeowners for annual policy discounts.
                  </p>
                </div>

                <div className="glass-divider-h" />

                <div>
                  <p className="text-sm font-bold text-[#0A1F3C]">
                    Zero Leftover Nail Headaches
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Every install wraps with tarping cleanup and multi-pass rolling
                    magnetic sweeps across driveways, patios, and lawns.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* 5. INTERACTIVE MONTHLY FINANCING STUDIO */}
      <section className="py-16 sm:py-22 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[360px] rounded-full bg-gradient-to-r from-[#EA580C]/10 via-sky-500/8 to-[#0A1F3C]/10 blur-3xl pointer-events-none"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Flexible Texas Financing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1">
              Upgrade Now Without Draining Savings
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Whether covering an insurance deductible, upgrading to standing-seam
              metal, or bundling solar, dial in your monthly payment below.
            </p>
          </div>
          <FinancingCalculator compact />
        </div>
      </section>

      {/* 6. 4-STEP HAIL & INSURANCE WALKTHROUGH (Continuous Smoked-Glass Ribbon) */}
      <section id="storm-claims" className="py-16 sm:py-22 ambient-dark text-white relative">
        <div className="glass-divider-h-dark absolute top-0 left-0 right-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
                <CloudHail className="w-4 h-4 text-[#EA580C]" />
                Storm &amp; Hail Claim Support
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white mt-1">
                How We Simplify Your Insurance Claim
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              From initial drone proof to meeting your adjuster on the roof—guided
              clearly without pressure or guesswork.
            </p>
          </div>

          <div className="glass-pane-dark rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-7 items-stretch">
              {CLAIM_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={item.step}>
                    <div className="space-y-3 group py-1">
                      <div className="flex items-center justify-between">
                        <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(234,88,12,0.5)]">
                          <Icon className="w-5 h-5 text-white" />
                        </span>
                        <span className="font-display text-3xl font-extrabold text-white/20 group-hover:text-orange-300/60 transition-colors">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold uppercase text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    {idx < CLAIM_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:block glass-divider-v-dark"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
        <div className="glass-divider-h-dark absolute bottom-0 left-0 right-0" />
      </section>

      {/* 7. INTERACTIVE TEXAS CORRIDOR & GOOGLE BRANCH HUB */}
      <section className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Live Texas Network &amp; Local Dispatch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1">
              Local Crews Across Four Major Texas Markets
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Click any city beacon or switch to Live Street Map to verify local
              coverage, direct branch phones, and Google Directions.
            </p>
          </div>
          <GoogleBranchHub />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* 8. GOOGLE REVIEWS & COMMERCIAL COLLABORATIONS */}
      <section id="reviews" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Verified Homeowner &amp; Commercial Proof
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1">
              Trusted Across Texas Neighborhoods &amp; Commercial Portfolios
            </h2>
          </div>
          <GoogleReviewsSection />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* 9. FULL-STACK SMART LEAD CAPTURE FUNNEL */}
      <section id="free-inspection" className="py-16 sm:py-22">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel />
        </div>
      </section>
    </div>
  );
}
