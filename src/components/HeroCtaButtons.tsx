"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLeadContext } from "@/components/LeadContext";

export function HeroCtaButtons() {
  const { jumpToFunnel, setAiDrawerOpen } = useLeadContext();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={() => jumpToFunnel({ service: "roofing" })}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-bold shadow-lg transition-colors cursor-pointer"
      >
        <span>Book Free Drone Inspection</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => setAiDrawerOpen(true)}
        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-orange-300" />
        <span>Ask Chief AI Advisor</span>
      </button>
    </div>
  );
}
