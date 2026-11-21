"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ShieldCheck } from "lucide-react";
import { useLeadContext } from "@/components/LeadContext";

interface TermOption {
  id: string;
  label: string;
  months: number;
  apr: number;
  note: string;
}

const TERM_OPTIONS: TermOption[] = [
  {
    id: "promo-12",
    label: "12-Mo Same-As-Cash",
    months: 12,
    apr: 0,
    note: "0% promotional payoff if paid in full within 12 months",
  },
  {
    id: "60-mo",
    label: "60 Months",
    months: 60,
    apr: 8.99,
    note: "Balanced 5-year fixed monthly plan",
  },
  {
    id: "120-mo",
    label: "120 Months",
    months: 120,
    apr: 9.49,
    note: "Lower monthly payment for full replacements",
  },
  {
    id: "144-mo",
    label: "144 Months",
    months: 144,
    apr: 9.99,
    note: "Lowest monthly outlay for roof + solar bundles",
  },
];

const PROJECT_PRESETS = [
  { label: "Repair / Gutters", amount: 5500 },
  { label: "Class 4 Roof", amount: 14500 },
  { label: "Standing-Seam Metal", amount: 24000 },
  { label: "Roof + Solar Bundle", amount: 34000 },
];

function calculateMonthlyPayment(amount: number, months: number, apr: number) {
  if (apr <= 0) {
    return amount / months;
  }
  const r = apr / 100 / 12;
  const factor = Math.pow(1 + r, months);
  return (amount * (r * factor)) / (factor - 1);
}

export function FinancingCalculator({
  compact = false,
  initialAmount = 14500,
}: {
  compact?: boolean;
  initialAmount?: number;
}) {
  const { jumpToFunnel, setEstimatedLoanAmount } = useLeadContext();
  const [amount, setAmount] = useState(initialAmount);
  const [termId, setTermId] = useState<string>("120-mo");

  const activeTerm = useMemo(
    () => TERM_OPTIONS.find((t) => t.id === termId) ?? TERM_OPTIONS[2],
    [termId]
  );

  const monthly = useMemo(
    () => calculateMonthlyPayment(amount, activeTerm.months, activeTerm.apr),
    [amount, activeTerm]
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            <Calculator className="w-4 h-4" />
            Interactive Payment Estimator
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0A1F3C] mt-1">
            Estimate Your Monthly Roof Payment
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-4 h-4" />
          $0-Down Options Available
        </span>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2 mb-5">
        {PROJECT_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setAmount(preset.amount)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              amount === preset.amount
                ? "bg-[#0A1F3C] text-white border-[#0A1F3C]"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
            }`}
          >
            {preset.label} (${(preset.amount / 1000).toFixed(1).replace(".0", "")}K)
          </button>
        ))}
      </div>

      {/* Project Slider */}
      <div className="mb-6">
        <div className="flex items-baseline justify-between mb-2">
          <label
            htmlFor="financing-amount-slider"
            className="text-sm font-semibold text-slate-700"
          >
            Estimated Project Scope
          </label>
          <span className="font-display text-3xl font-extrabold text-[#0A1F3C]">
            ${amount.toLocaleString()}
          </span>
        </div>
        <input
          id="financing-amount-slider"
          type="range"
          min={5000}
          max={45000}
          step={500}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full accent-[#EA580C] cursor-pointer h-2 bg-slate-200 rounded-lg"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>$5,000</span>
          <span>$25,000</span>
          <span>$45,000</span>
        </div>
      </div>

      {/* Term Selector */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-700 mb-2">
          Select Repayment Term
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TERM_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTermId(opt.id)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                termId === opt.id
                  ? "bg-[#EA580C] text-white border-[#EA580C] shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Result Banner */}
      <div className="rounded-xl bg-[#0A1F3C] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-orange-300 font-bold">
            Estimated Monthly Payment
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-display text-4xl sm:text-5xl font-extrabold text-white">
              ${Math.round(monthly).toLocaleString()}
            </span>
            <span className="text-sm text-slate-300">/ month est.</span>
          </div>
          <p className="text-xs text-slate-300 mt-1">{activeTerm.note}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setEstimatedLoanAmount(amount);
              jumpToFunnel({ financingInterest: true });
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            <span>Pre-Qualify With Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          {compact && (
            <Link
              href="/financing"
              className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              Full Financing Page
            </Link>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          Can also cover insurance deductibles or roof + solar upgrades
        </span>
        <span>
          *Illustrative estimate only; final APR &amp; terms subject to lender
          credit approval.
        </span>
      </div>
    </div>
  );
}
