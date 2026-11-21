import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BRANCHES, SERVICES, type BranchId } from "@/data/roofChiefs";
import { GoogleBranchHub } from "@/components/GoogleBranchHub";
import { SmartLeadFunnel } from "@/components/SmartLeadFunnel";

export function generateStaticParams() {
  return BRANCHES.map((branch) => ({ city: branch.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const branch = BRANCHES.find((b) => b.id === city);
  if (!branch) return {};
  return {
    title: `Roofing, Solar & Exteriors in ${branch.city}, TX | Roof Chiefs`,
    description: `${branch.localSummary} Call ${branch.city} directly at ${branch.phoneDisplay} for a free drone roof inspection.`,
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const branch = BRANCHES.find((b) => b.id === city);
  if (!branch) {
    notFound();
  }

  return (
    <div className="ambient-canvas">
      {/* City Smoked-Glass Hero */}
      <section className="ambient-dark text-white py-14 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300 hover:text-orange-200 mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Texas Markets</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-orange-200">
                <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>{branch.serviceAreaLabel}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-tight">
                {branch.localHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {branch.localSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#free-inspection"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_12px_28px_-6px_rgba(234,88,12,0.55)] transition-all"
                >
                  <span>Schedule {branch.city} Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={branch.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/95 text-[#0A1F3C] text-sm font-bold hover:bg-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#EA580C]" />
                  <span>Call {branch.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-pane-dark rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                    {branch.shortLabel} Dispatch
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    4.9★ Google Rated
                  </span>
                </div>

                {branch.address && (
                  <p className="text-sm text-slate-200">{branch.address}</p>
                )}

                <div className="glass-divider-h-dark" />

                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold">
                    Verified Direct Number
                  </p>
                  <a
                    href={branch.phoneHref}
                    className="font-display text-3xl font-extrabold text-white hover:text-orange-300"
                  >
                    {branch.phoneDisplay}
                  </a>
                  {branch.secondaryPhoneDisplay && branch.secondaryPhoneHref && (
                    <p className="text-xs text-slate-300 mt-1">
                      Secondary line:{" "}
                      <a href={branch.secondaryPhoneHref} className="underline">
                        {branch.secondaryPhoneDisplay}
                      </a>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {branch.neighborhoods.slice(0, 6).map((hood) => (
                    <span
                      key={hood}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-100"
                    >
                      {hood}
                    </span>
                  ))}
                </div>

                <div className="glass-divider-h-dark" />

                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    BBB A+ • $25K Guarantee
                  </span>
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-orange-300 hover:underline font-semibold"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="glass-divider-h-dark absolute bottom-0 left-0 right-0" />
      </section>

      {/* Climate Focus & Interactive Branch Hub */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Local Storm &amp; Climate Readiness
                </span>
                <h2 className="font-display text-3xl font-extrabold uppercase text-[#0A1F3C] mt-1">
                  Built Specifically For {branch.city} Roofs
                </h2>
                <p className="text-sm text-amber-900 glass-pane rounded-2xl px-4 py-3 mt-3 font-medium">
                  {branch.stormZoneNote}
                </p>
              </div>

              <div className="space-y-3 pl-4 border-l-2 border-[#EA580C]/40">
                {branch.climateFocus.map((point) => (
                  <div key={point} className="flex items-start gap-3 py-1">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-display text-2xl font-bold uppercase text-[#0A1F3C]">
                All Trades Available in {branch.city}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="glass-pane p-4 rounded-2xl hover:-translate-y-0.5 transition-transform"
                  >
                    <p className="font-display text-xl font-bold uppercase text-[#0A1F3C]">
                      {srv.shortName}
                    </p>
                    <p className="text-[11px] text-[#EA580C] font-semibold mt-0.5">
                      Learn more →
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-divider-h" />

          <GoogleBranchHub initialBranchId={branch.id as BranchId} />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* Localized Lead Funnel */}
      <section id="free-inspection" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel defaultBranchId={branch.id as BranchId} />
        </div>
      </section>
    </div>
  );
}
