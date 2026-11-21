"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLeadContext } from "@/components/LeadContext";

export function HeroCtaButtons() {
  const { jumpToFunnel, setAiDrawerOpen } = useLeadContext();

  return (
    <div className="flex flex-wrap items-center gap-3.5 pt-2">
      <button
        type="button"
        onClick={() => jumpToFunnel({ service: "roofing" })}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm sm:text-base font-bold shadow-[0_14px_30px_-8px_rgba(234,88,12,0.6)] transition-all cursor-pointer"
      >
        <span>Book Free Drone Inspection</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => setAiDrawerOpen(true)}
        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/25 text-white text-sm sm:text-base font-semibold shadow-lg transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-orange-300" />
        <span>Ask Chief AI Advisor</span>
      </button>
    </div>
  );
}
