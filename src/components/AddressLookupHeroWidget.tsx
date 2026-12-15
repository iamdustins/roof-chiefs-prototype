"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Search,
  Sparkles,
} from "lucide-react";
import { DEMO_ADDRESSES, lookupAddresses } from "@/data/demoAddresses";
import { useLeadContext } from "@/components/LeadContext";

export function AddressLookupHeroWidget() {
  const {
    address: query,
    editAddress,
    selectedProperty,
    setSelectedProperty,
    jumpToFunnel,
  } = useLeadContext();
  const results = selectedProperty ? [] : lookupAddresses(query);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleSelect(item: (typeof DEMO_ADDRESSES)[number]) {
    setDropdownOpen(false);
    setSelectedProperty(item);
  }

  return (
    <div
      ref={containerRef}
      className="glass-pane-dark rounded-3xl p-5 sm:p-6 text-white relative"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
          <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
          <span>Instant Property &amp; Storm Check</span>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-200">
          Free Drone Inspection
        </span>
      </div>

      <label
        htmlFor="hero-address-input"
        className="block text-sm font-medium text-slate-100 mb-2.5"
      >
        Enter the property to inspect or try a sample below. Use fictional
        details only.
      </label>

      {/* Luminous Frosted Search Input */}
      <div className="relative">
        <div className="relative flex items-center">
          <MapPin className="w-4 h-4 text-[#EA580C] absolute left-3.5 pointer-events-none" />
          <input
            id="hero-address-input"
            maxLength={180}
            type="text"
            value={query}
            onChange={(e) => {
              editAddress(e.target.value);
              setDropdownOpen(e.target.value.trim().length >= 3);
            }}
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key === "Escape") setDropdownOpen(false);
            }}
            onFocus={() => {
              if (results.length > 0) setDropdownOpen(true);
            }}
            placeholder="101 Sample Oak Lane or a Texas ZIP"
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-white/70 bg-white/95 text-sm text-slate-900 placeholder:text-slate-400 shadow-[inset_0_2px_6px_rgba(10,31,60,0.08)] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
          />
          <div className="absolute right-3.5 text-slate-400">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Frosted Autocomplete Dropdown */}
        {dropdownOpen && results.length > 0 && (
          <ul
            aria-label="Sample properties"
            className="absolute left-0 right-0 mt-1.5 bg-white/96 backdrop-blur-xl border border-white rounded-xl shadow-2xl z-30 max-h-64 overflow-y-auto divide-y divide-slate-100"
          >
            {results.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-orange-50/80 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0A1F3C] truncate">
                      {item.formattedAddress}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {item.branchName} • {item.branchPhone}
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Select
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {query.trim().length >= 3 && !selectedProperty && (
        <button
          type="button"
          className="mt-2 text-sm underline text-orange-200"
          onClick={() => {
            setDropdownOpen(false);
            jumpToFunnel();
          }}
        >
          Use the address I typed →
        </button>
      )}

      {/* Translucent Glass Quick Demo Address Chips */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold text-slate-300 mr-1">
          Quick try:
        </span>
        {DEMO_ADDRESSES.slice(0, 4).map((chip, i) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => handleSelect(chip)}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#EA580C]/85 border border-white/15 text-slate-100 transition-all cursor-pointer"
          >
            {
              ["San Antonio", "Austin / Round Rock", "Houston / Katy", "Cuero"][
                i
              ]
            }
          </button>
        ))}
      </div>

      {/* Refractive Seam + Verified Property Readout */}
      {selectedProperty && (
        <div className="mt-4 pt-4 space-y-3">
          <div className="glass-divider-h-dark mb-3" />

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Demo property matched</span>
              </div>
              <p className="text-sm font-bold text-white mt-1 break-words">
                {selectedProperty.formattedAddress}
              </p>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#EA580C] text-[11px] font-bold uppercase tracking-wide shadow-md">
              {selectedProperty.branchName.split("&")[0].trim()}
            </span>
          </div>

          <div className="flex items-start gap-2 text-xs text-amber-100 bg-white/8 border border-white/12 rounded-xl px-3 py-2">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>{selectedProperty.stormZoneNote}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => jumpToFunnel({ service: "roofing" })}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.55)] transition-all cursor-pointer"
            >
              <span>Request Free Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${selectedProperty.branchPhone.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-orange-300" />
              <span>{selectedProperty.branchPhone}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
