import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BRANCHES, SERVICES, type BranchId } from "@/data/roofChiefs";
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

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${
    branch.lon - 0.1
  }%2C${branch.lat - 0.06}%2C${branch.lon + 0.1}%2C${
    branch.lat + 0.06
  }&layer=mapnik&marker=${branch.lat}%2C${branch.lon}`;

  return (
    <div>
      {/* City Hero */}
      <section className="bg-[#0A1F3C] text-white py-14 sm:py-20">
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-orange-200">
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-lg transition-colors"
                >
                  <span>Schedule {branch.city} Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={branch.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#0A1F3C] text-sm font-bold hover:bg-slate-100 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#EA580C]" />
                  <span>Call {branch.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white h-[320px]">
                <iframe
                  title={`Roof Chiefs ${branch.city} Google Map`}
                  src={mapSrc}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Focus & Neighborhoods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Local Storm &amp; Climate Readiness
              </span>
              <h2 className="font-display text-3xl font-extrabold uppercase text-[#0A1F3C] mt-1">
                Built Specifically For {branch.city} Roofs
              </h2>
              <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mt-3 font-medium">
                {branch.stormZoneNote}
              </p>
            </div>

            <div className="space-y-3">
              {branch.climateFocus.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#0A1F3C] mb-3">
                All Trades Available in {branch.city}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-[#EA580C] text-center transition-colors"
                  >
                    <p className="font-display text-lg font-bold uppercase text-[#0A1F3C]">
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

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0A1F3C] text-white p-6 space-y-4">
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

              <div className="pt-3 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Areas &amp; Neighborhoods Covered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {branch.neighborhoods.map((hood) => (
                    <span
                      key={hood}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/10 text-slate-100"
                    >
                      {hood}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>BBB A+ • $25,000 Good Contractors Guarantee</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 bg-[#F8FAFC]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Other Texas Locations
              </p>
              <div className="grid grid-cols-2 gap-2">
                {BRANCHES.filter((b) => b.id !== branch.id).map((other) => (
                  <Link
                    key={other.id}
                    href={`/locations/${other.id}`}
                    className="p-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#EA580C] text-xs font-bold text-[#0A1F3C]"
                  >
                    {other.city}
                    <span className="block text-[11px] font-normal text-slate-500">
                      {other.phoneDisplay}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Localized Lead Funnel */}
      <section
        id="free-inspection"
        className="py-16 bg-[#F8FAFC] border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel defaultBranchId={branch.id as BranchId} />
        </div>
      </section>
    </div>
  );
}
