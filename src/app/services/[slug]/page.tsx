import type { Metadata } from "next";
import React from "react";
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
    <div className="ambient-canvas">
      <JsonLdSchema
        faqs={service.faqs}
        pageTitle={service.seoTitle}
        pageUrl={`${BRAND.domain}/services/${service.slug}`}
      />

      {/* Smoked Glass Hero Band */}
      <section className="ambient-dark text-white py-14 sm:py-20 relative">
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
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-orange-300">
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_12px_28px_-6px_rgba(234,88,12,0.55)] transition-all"
                >
                  <span>Request Free {service.shortName} Inspection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/financing"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  <Calculator className="w-4 h-4 text-orange-300" />
                  <span>{service.startingEstimate}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-pane-dark p-2 rounded-[26px]">
                <div className="rounded-[18px] overflow-hidden aspect-[16/10]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="glass-divider-h-dark absolute bottom-0 left-0 right-0" />
      </section>

      {/* Highlights Ribbon + Systems */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="glass-pane rounded-3xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-5 items-stretch">
              {service.highlights.map((item, idx) => (
                <React.Fragment key={item}>
                  <div className="flex items-start gap-2.5 py-1">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#0A1F3C]">
                      {item}
                    </span>
                  </div>
                  {idx < service.highlights.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block glass-divider-v"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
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
                  className="glass-pane rounded-2xl p-6 hover:-translate-y-0.5 transition-transform"
                >
                  <h3 className="font-display text-2xl font-bold uppercase text-[#0A1F3C]">
                    {sys.title}
                  </h3>
                  <div className="glass-divider-h my-3" />
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sys.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Smoked Glass Financing & Guarantee Callout */}
          <div className="glass-pane-dark rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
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
                className="px-5 py-3 rounded-full bg-white/95 text-[#0A1F3C] text-sm font-bold hover:bg-white transition-colors"
              >
                Calculate Monthly Payment
              </Link>
              <a
                href={BRAND.primaryPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="glass-divider-h" />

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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      {/* Pre-Selected Funnel */}
      <section id="free-inspection" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel defaultService={service.slug as ServiceSlug} />
        </div>
      </section>
    </div>
  );
}
