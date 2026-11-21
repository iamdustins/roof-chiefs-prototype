"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="glass-pane rounded-3xl overflow-hidden divide-y divide-slate-200/60">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-white/60 transition-colors cursor-pointer"
            >
              <span className="font-bold text-sm sm:text-base text-[#0A1F3C]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#EA580C] shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                <div className="glass-divider-h mb-3.5" />
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
