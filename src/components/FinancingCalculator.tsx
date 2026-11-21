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
    <div className="glass-pane rounded-3xl p-6 sm:p-8 lg:p-10">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            <Calculator className="w-4 h-4" />
            Interactive Payment Studio
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0A1F3C] mt-1">
            Estimate Your Monthly Roof Payment
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 text-xs font-semibold border border-emerald-500/25">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          $0-Down Options Available
        </span>
      </div>

      {/* Split Controls & Smoked Glass Readout Divided by Hairline Seam */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_auto_1fr] gap-7 lg:gap-8 items-stretch">
        {/* Left Controls */}
        <div className="space-y-6 flex flex-col justify-between">
          {/* Translucent Glass Project Presets */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Quick Scope Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {PROJECT_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setAmount(preset.amount)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    amount === preset.amount
                      ? "bg-[#0A1F3C] text-white shadow-md"
                      : "bg-white/70 hover:bg-white text-slate-700 border border-white shadow-2xs"
                  }`}
                >
                  {preset.label} (${(preset.amount / 1000).toFixed(1).replace(".0", "")}K)
                </button>
              ))}
            </div>
          </div>

          {/* Sleek Glass Slider */}
          <div>
            <div className="flex items-baseline justify-between mb-3">
              <label
                htmlFor="financing-amount-slider"
                className="text-sm font-semibold text-slate-700"
              >
                Estimated Project Scope
              </label>
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F3C]">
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
              className="glass-range"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-2">
              <span>$5,000</span>
              <span>$25,000</span>
              <span>$45,000</span>
            </div>
          </div>

          {/* Term Selector */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-2.5">
              Select Repayment Term
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {TERM_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTermId(opt.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    termId === opt.id
                      ? "bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-[0_8px_20px_-6px_rgba(234,88,12,0.5)]"
                      : "bg-white/70 hover:bg-white text-slate-700 border border-white shadow-2xs"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical Refractive Glass Divider */}
        <div aria-hidden="true" className="hidden lg:block glass-divider-v" />

        {/* Right Smoked Glass Readout Panel */}
        <div className="glass-pane-dark rounded-2xl p-6 text-white flex flex-col justify-between gap-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EA580C]/25 blur-3xl pointer-events-none"
          />

          <div className="relative space-y-2">
            <p className="text-xs uppercase tracking-wider text-orange-300 font-bold">
              Estimated Monthly Payment
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl sm:text-6xl font-extrabold text-white tracking-tight">
                ${Math.round(monthly).toLocaleString()}
              </span>
              <span className="text-sm text-slate-300">/ month est.</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              {activeTerm.note}
            </p>
          </div>

          <div className="relative space-y-2.5">
            <div className="glass-divider-h-dark mb-4" />
            <button
              type="button"
              onClick={() => {
                setEstimatedLoanAmount(amount);
                jumpToFunnel({ financingInterest: true });
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.55)] transition-all cursor-pointer"
            >
              <span>Pre-Qualify With Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {compact && (
              <Link
                href="/financing"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors"
              >
                Explore Full Financing Plans →
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="glass-divider-h mt-7 mb-4" />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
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
