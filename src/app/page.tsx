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

export default function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0A1F3C] text-white">
        <img
          src="/images/hero-texas-roof.jpg"
          alt="Texas Hill Country limestone home with charcoal standing-seam metal roof installed by Roof Chiefs"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F3C]/95 via-[#0A1F3C]/85 to-[#0A1F3C]/55" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold text-orange-200">
                <Award className="w-4 h-4 text-[#EA580C]" />
                <span>
                  3x Voted San Antonio Current Best Roofing (2023, 2024 &amp; 2026)
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.03] text-white">
                Texas Roofing Built For{" "}
                <span className="text-[#EA580C]">Hail, Heat</span> &amp; 40-Year
                Curb Appeal
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                From emergency hail restoration and insurance claim walkthroughs
                to standing-seam metal, solar integration, siding, and seamless
                gutters—protect your home or commercial property across{" "}
                <strong className="text-white">
                  San Antonio, Austin, Houston, and Cuero
                </strong>
                .
              </p>

              {/* Trust Pill Strip */}
              <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  4.9 Google Rating
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  $25,000 Guarantee
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-orange-300" />
                  BBB A+ Accredited
                </span>
              </div>

              <HeroCtaButtons />
            </div>

            {/* Hero Right Interactive Address Lookup */}
            <div className="lg:col-span-5">
              <AddressLookupHeroWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGH-CONTRAST AWARDS & CREDENTIALS RIBBON */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND.awards.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-start justify-between gap-3"
              >
                <div>
                  <p className="font-display text-lg font-bold uppercase text-[#0A1F3C]">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.subtitle}</p>
                </div>
                <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-[#C2410C] border border-orange-200">
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE EXTERIOR SERVICES */}
      <section className="py-16 sm:py-20 bg-white">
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
            <p className="text-sm sm:text-base text-slate-600 max-w-md">
              No passing the blame between roofers, solar installers, and gutter
              crews—every Roof Chiefs project is backed by one unified warranty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((srv) => {
              const Icon = SERVICE_ICONS[srv.slug];
              return (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#EA580C] hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 relative">
                      <img
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0A1F3C]/90 text-white text-xs font-bold">
                        <Icon className="w-3.5 h-3.5 text-[#EA580C]" />
                        {srv.shortName}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <h3 className="font-display text-2xl font-bold uppercase text-[#0A1F3C] group-hover:text-[#EA580C] transition-colors">
                        {srv.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {srv.tagline}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {srv.highlights.slice(0, 2).map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs text-slate-600"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600">{srv.startingEstimate}</span>
                    <span className="inline-flex items-center gap-1 text-[#EA580C] group-hover:translate-x-0.5 transition-transform">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE & AFTER SHOWCASE */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Interactive Storm Transformation
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] leading-tight">
                See The Roof Chiefs Difference Up Close
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Slide across a real-style Texas hail restoration—from bruised,
                granule-stripped 3-tab shingles to a crisp Class 4 impact-resistant
                architectural system with dark bronze seamless gutters.
              </p>

              <div className="space-y-3 pt-1">
                <div className="rounded-xl bg-white p-4 border border-slate-200">
                  <p className="text-sm font-bold text-[#0A1F3C]">
                    Up to 30% Potential Texas Insurance Credits
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    UL 2218 Class 4 impact-rated shingles help resist future hail
                    damage and often qualify for annual homeowners policy discounts.
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-slate-200">
                  <p className="text-sm font-bold text-[#0A1F3C]">
                    Zero Leftover Nail Headaches
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    Every job concludes with full property tarping cleanup and
                    multi-pass rolling magnetic sweeps across driveways and lawns.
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

      {/* 5. INTERACTIVE MONTHLY FINANCING SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Flexible Texas Financing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1">
              Upgrade Now Without Draining Savings
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Whether covering an insurance deductible, upgrading to standing-seam
              metal, or bundling solar, customize your estimated monthly payment
              below.
            </p>
          </div>
          <FinancingCalculator compact />
        </div>
      </section>

      {/* 6. 4-STEP TEXAS HAIL & INSURANCE CLAIMS GUIDE */}
      <section
        id="storm-claims"
        className="py-16 sm:py-20 bg-[#0A1F3C] text-white"
      >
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
            <p className="text-sm text-slate-300 max-w-md">
              We take the confusion out of Texas storm claims—guided directly by
              experienced specialists from first photo to final inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLAIM_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-[#EA580C] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-white/25">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. GOOGLE MAPS & 4-CITY TEXAS BRANCH HUB */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Live Google Maps &amp; Local Dispatch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1">
              Local Crews Across Four Major Texas Markets
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Switch tabs to view each city&apos;s interactive Google Map, verified
              direct phone line, and dedicated local service neighborhoods.
            </p>
          </div>
          <GoogleBranchHub />
        </div>
      </section>

      {/* 8. GOOGLE REVIEWS & COMMERCIAL COLLABORATIONS */}
      <section id="reviews" className="py-16 sm:py-20 bg-white">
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

      {/* 9. FULL-STACK SMART LEAD CAPTURE FUNNEL */}
      <section
        id="free-inspection"
        className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel />
        </div>
      </section>
    </div>
  );
}
