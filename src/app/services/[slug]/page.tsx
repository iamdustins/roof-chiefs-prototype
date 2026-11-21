import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND, SERVICES, type ServiceSlug } from "@/data/roofChiefs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SmartLeadFunnel } from "@/components/SmartLeadFunnel";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export function generateStaticParams() {
  return SERVICES.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return (
    <div>
      <JsonLdSchema
        faqs={service.faqs}
        pageTitle={service.seoTitle}
        pageUrl={`${BRAND.domain}/services/${service.slug}`}
      />

      {/* Hero Band */}
      <section className="bg-[#0A1F3C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300 hover:text-orange-200 mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EA580C] text-xs font-bold uppercase tracking-wider text-white">
                {service.name}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-tight">
                {service.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {service.heroSubhead}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#free-inspection"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-lg transition-colors"
                >
                  <span>Request Free {service.shortName} Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/financing"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors"
                >
                  <Calculator className="w-4 h-4 text-orange-300" />
                  <span>{service.startingEstimate}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Texas Specs & Systems */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-[#0A1F3C]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Engineered For Texas Weather
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C] mt-1 mb-6">
              {service.name} Options &amp; Assemblies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.systems.map((sys) => (
                <div
                  key={sys.title}
                  className="rounded-2xl border border-slate-200 p-6 bg-white shadow-2xs"
                >
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0A1F3C]">
                    {sys.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {sys.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Financing & Guarantee Banner */}
          <div className="rounded-2xl bg-[#0A1F3C] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                <ShieldCheck className="w-4 h-4" />
                <span>$25,000 Good Contractors Guarantee + Flexible Payments</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                Typical Project Range: ${service.typicalRange[0].toLocaleString()} – $
                {service.typicalRange[1].toLocaleString()}
              </h3>
              <p className="text-sm text-slate-300">
                Need exact roof measurements, insurance scope review, or monthly
                financing? Speak with a specialist today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/financing"
                className="px-5 py-3 rounded-xl bg-white text-[#0A1F3C] text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                Calculate Monthly Payment
              </Link>
              <a
                href={BRAND.primaryPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              Homeowner Answers
            </span>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#0A1F3C] mt-1 mb-5">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Pre-Selected Funnel */}
      <section
        id="free-inspection"
        className="py-16 bg-[#F8FAFC] border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel defaultService={service.slug as ServiceSlug} />
        </div>
      </section>
    </div>
  );
}
