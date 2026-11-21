"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  Star,
} from "lucide-react";
import {
  BRANCHES,
  getBranchById,
  isBranchOpenNow,
  type BranchId,
} from "@/data/roofChiefs";
import { useLeadContext } from "@/components/LeadContext";

export function GoogleBranchHub({
  initialBranchId = "san-antonio",
}: {
  initialBranchId?: BranchId;
}) {
  const { selectedProperty } = useLeadContext();
  const [manualBranchId, setManualBranchId] = useState<BranchId | null>(null);
  const [openStatus, setOpenStatus] = useState({
    isOpen: true,
    label: "Mon–Fri 8 AM–8 PM CT",
    detail: "24/7 Emergency Storm Dispatch",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpenStatus(isBranchOpenNow(new Date()));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const activeId =
    manualBranchId ?? selectedProperty?.branchId ?? initialBranchId;
  const branch = getBranchById(activeId);
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${
    branch.lon - 0.1
  }%2C${branch.lat - 0.06}%2C${branch.lon + 0.1}%2C${
    branch.lat + 0.06
  }&layer=mapnik&marker=${branch.lat}%2C${branch.lon}`;

  return (
    <div className="space-y-6">
      {/* 4 Texas Branch Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {BRANCHES.map((item) => {
          const isActive = item.id === branch.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setManualBranchId(item.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? "bg-[#0A1F3C] text-white border-[#0A1F3C] shadow-md"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#EA580C] hover:text-[#0A1F3C]"
              }`}
            >
              <MapPin
                className={`w-4 h-4 ${
                  isActive ? "text-[#EA580C]" : "text-slate-400"
                }`}
              />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Card: Live Google Map + Branch Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
        {/* Embedded Live Google Map */}
        <div className="lg:col-span-7 min-h-[340px] lg:min-h-[420px] bg-slate-100 relative">
          <iframe
            key={branch.id}
            title={`Roof Chiefs Google Map — ${branch.name}`}
            src={mapSrc}
            className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#0A1F3C]/95 text-white px-3.5 py-2 rounded-lg text-xs font-medium shadow-lg flex items-center gap-2 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              Interactive Service Map • {branch.name}
            </span>
          </div>
        </div>

        {/* Google Business Profile & Branch Details */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                {openStatus.label}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                4.9 Google Rated
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0A1F3C]">
                {branch.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {branch.localSummary}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm">
              {branch.address && (
                <div className="flex items-start gap-2.5 text-slate-700">
                  <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span className="font-medium">{branch.address}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#EA580C] shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href={branch.phoneHref}
                    className="font-bold text-[#0A1F3C] hover:text-[#EA580C] underline decoration-orange-300"
                  >
                    {branch.phoneDisplay}
                  </a>
                  {branch.secondaryPhoneDisplay && branch.secondaryPhoneHref && (
                    <a
                      href={branch.secondaryPhoneHref}
                      className="text-slate-600 hover:text-[#0A1F3C] font-medium"
                    >
                      / {branch.secondaryPhoneDisplay}
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600 pt-1">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{branch.stormZoneNote}</span>
              </div>
            </div>

            {/* Neighborhoods Covered */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Local Communities Served
              </p>
              <div className="flex flex-wrap gap-1.5">
                {branch.neighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                  >
                    {hood}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Google Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
            <a
              href={branch.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0A1F3C] text-xs font-bold transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Google Directions</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <Link
              href={`/locations/${branch.id}`}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors"
            >
              <span>{branch.city} Service Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
