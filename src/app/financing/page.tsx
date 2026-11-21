import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/data/roofChiefs";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SmartLeadFunnel } from "@/components/SmartLeadFunnel";
import { JsonLdSchema } from "@/components/JsonLdSchema";

export const metadata: Metadata = {
  title: "Roofing, Solar & Exterior Financing Options",
  description:
    "Explore flexible monthly payments, 12-month same-as-cash promotional plans, and $0-down options for roofing, standing-seam metal, solar, siding, and gutters in Texas.",
};

const FINANCING_FAQS = [
  {
    question: "Can I check financing options without hurting my credit score?",
    answer:
      "Yes. Soft-pull pre-qualification checks allow homeowners to preview real monthly payment terms without impacting their credit score prior to formal loan selection.",
  },
  {
    question: "Can financing cover my insurance deductible or upgrades?",
    answer:
      "Yes! Many Texas homeowners use monthly payment plans to finance their storm deductible, upgrade from 3-tab shingles to Class 4 architectural or standing-seam metal, or bundle seamless gutters and solar.",
  },
  {
    question: "Are there prepayment penalties if I pay off my roof early?",
    answer:
      "Standard home-improvement installment and promotional same-as-cash options typically have zero prepayment penalties so you can pay off the balance early whenever you want.",
  },
];

const PLANS = [
  {
    icon: Clock,
    title: "12-Month Promo Options",
    detail:
      "Same-as-cash style promotional options let you install immediately while keeping cash liquid until funds or insurance claim checks settle.",
  },
  {
    icon: ShieldCheck,
    title: "Fixed Monthly Plans",
    detail:
      "Predictable 5-, 10-, and 12-year terms with zero prepayment penalties make standing-seam metal or roof + solar upgrades comfortable.",
  },
  {
    icon: Sparkles,
    title: "Lender Portal Ready",
    detail:
      "Ready for direct 1-click integration with Roof Chiefs' preferred lender link (e.g., Hearth, GoodLeap, or Enhancify) as soon as connected.",
  },
];

export default function FinancingPage() {
  return (
    <div className="ambient-canvas">
      <JsonLdSchema
        faqs={FINANCING_FAQS}
        pageTitle="Roofing & Exterior Financing | Roof Chiefs TX"
        pageUrl={`${BRAND.domain}/financing`}
      />

      <section className="ambient-dark text-white py-14 sm:py-18 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300 hover:text-orange-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-orange-300 ml-3">
            <CreditCard className="w-3.5 h-3.5 text-[#EA580C]" />
            Flexible Payment Options
          </span>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase leading-tight">
            Protect Your Home Now. Pay Comfortably Over Time.
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Don&apos;t wait on an active leak or aging shingles. Roof Chiefs
            offers flexible financing across roofing, standing-seam metal,
            solar integration, siding, and seamless gutters—all backed by our
            $25,000 Good Contractors Guarantee.
          </p>
        </div>
        <div className="glass-divider-h-dark absolute bottom-0 left-0 right-0" />
      </section>

      <section className="py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FinancingCalculator />

          <div className="glass-pane rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 md:gap-7 items-stretch">
              {PLANS.map((plan, idx) => {
                const Icon = plan.icon;
                return (
                  <React.Fragment key={plan.title}>
                    <div className="space-y-2.5 py-1">
                      <Icon className="w-6 h-6 text-[#EA580C]" />
                      <h2 className="font-display text-2xl font-bold uppercase text-[#0A1F3C]">
                        {plan.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {plan.detail}
                      </p>
                    </div>
                    {idx < PLANS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden md:block glass-divider-v"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="glass-divider-h my-6" />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-semibold text-[#0A1F3C]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Covers Full Replacements &amp; Deductibles
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Visa, Mastercard, Discover &amp; Cash Also Accepted
                </span>
              </div>
              <a
                href={BRAND.primaryPhoneHref}
                className="text-sm font-bold text-[#EA580C] hover:underline"
              >
                Questions? Call {BRAND.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#0A1F3C] mb-5">
            Financing Questions Answered
          </h2>
          <FaqAccordion items={FINANCING_FAQS} />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-divider-h" />
      </div>

      <section id="free-inspection" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SmartLeadFunnel />
        </div>
      </section>
    </div>
  );
}
