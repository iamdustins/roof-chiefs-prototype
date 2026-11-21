"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  Radar,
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

const SVG_NODES: Record<BranchId, { x: number; y: number; labelDx: number; labelDy: number }> = {
  austin: { x: 245, y: 112, labelDx: 0, labelDy: -18 },
  "san-antonio": { x: 185, y: 196, labelDx: -10, labelDy: 24 },
  cuero: { x: 278, y: 238, labelDx: 0, labelDy: 24 },
  houston: { x: 428, y: 174, labelDx: 0, labelDy: -18 },
};

export function GoogleBranchHub({
  initialBranchId = "san-antonio",
}: {
  initialBranchId?: BranchId;
}) {
  const { selectedProperty } = useLeadContext();
  const [manualBranchId, setManualBranchId] = useState<BranchId | null>(null);
  const [mapMode, setMapMode] = useState<"corridor" | "street">("corridor");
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
  const streetMapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${
    branch.lon - 0.1
  }%2C${branch.lat - 0.06}%2C${branch.lon + 0.1}%2C${
    branch.lat + 0.06
  }&layer=mapnik&marker=${branch.lat}%2C${branch.lon}`;

  return (
    <div className="space-y-6">
      {/* Top Bar: Branch Tabs + Map Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {BRANCHES.map((item) => {
            const isActive = item.id === branch.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setManualBranchId(item.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-[#0A1F3C] text-white shadow-lg"
                    : "bg-white/75 backdrop-blur-md text-slate-700 border border-white hover:bg-white shadow-2xs"
                }`}
              >
                <MapPin
                  className={`w-3.5 h-3.5 ${
                    isActive ? "text-[#EA580C]" : "text-slate-400"
                  }`}
                />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Glass Map View Switcher */}
        <div className="inline-flex items-center p-1 rounded-full bg-white/75 backdrop-blur-md border border-white shadow-2xs self-start">
          <button
            type="button"
            onClick={() => setMapMode("corridor")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mapMode === "corridor"
                ? "bg-[#0A1F3C] text-white shadow-sm"
                : "text-slate-600 hover:text-[#0A1F3C]"
            }`}
          >
            <Radar className="w-3.5 h-3.5 text-[#EA580C]" />
            <span>Texas Corridor Map</span>
          </button>
          <button
            type="button"
            onClick={() => setMapMode("street")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mapMode === "street"
                ? "bg-[#0A1F3C] text-white shadow-sm"
                : "text-slate-600 hover:text-[#0A1F3C]"
            }`}
          >
            <MapIcon className="w-3.5 h-3.5 text-[#EA580C]" />
            <span>Live Street Map</span>
          </button>
        </div>
      </div>

      {/* Main Frosted Glass Split Container */}
      <div className="glass-pane rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_auto_1fr]">
        {/* Left: Interactive Texas Corridor Glass Map OR Street Embed */}
        <div className="min-h-[360px] lg:min-h-[430px] relative ambient-dark overflow-hidden flex flex-col justify-between">
          {mapMode === "corridor" ? (
            <>
              <div className="relative z-10 px-6 pt-5 flex items-center justify-between text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Texas Storm &amp; Service Network
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  Click any city beacon
                </span>
              </div>

              {/* Architectural SVG Texas Corridor Map */}
              <div className="relative flex-1 flex items-center justify-center px-3 py-2">
                <svg
                  viewBox="0 0 560 320"
                  className="w-full h-full max-h-[330px]"
                  role="img"
                  aria-label="Interactive Texas Service Map showing San Antonio, Austin, Cuero, and Houston"
                >
                  <defs>
                    <radialGradient id="beaconGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#EA580C" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="corridorLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                      <stop offset="50%" stopColor="rgba(234,88,12,0.72)" />
                      <stop offset="100%" stopColor="rgba(56,189,248,0.45)" />
                    </linearGradient>
                  </defs>

                  {/* Subtle Topographic Drafting Lines */}
                  {[60, 120, 180, 240].map((y) => (
                    <line
                      key={`h-${y}`}
                      x1="20"
                      y1={y}
                      x2="540"
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  ))}
                  {[100, 200, 300, 400, 500].map((x) => (
                    <line
                      key={`v-${x}`}
                      x1={x}
                      y1="20"
                      x2={x}
                      y2="300"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Soft Stylized South-Central Texas & Gulf Coast Contour */}
                  <path
                    d="M 55 95 C 125 65, 250 55, 360 72 C 445 86, 495 130, 505 182 C 460 218, 390 250, 315 282 C 255 292, 185 268, 125 244 C 72 215, 48 155, 55 95 Z"
                    fill="rgba(255,255,255,0.035)"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.2"
                  />

                  {/* Glowing Highway Corridors (I-35, I-10, US-87/77) */}
                  <path
                    d="M 185 196 Q 218 152 245 112"
                    fill="none"
                    stroke="url(#corridorLine)"
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                  <path
                    d="M 185 196 Q 305 182 428 174"
                    fill="none"
                    stroke="url(#corridorLine)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M 185 196 Q 232 222 278 238"
                    fill="none"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 278 238 Q 355 215 428 174"
                    fill="none"
                    stroke="rgba(56,189,248,0.32)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />

                  {/* Interactive City Beacons */}
                  {BRANCHES.map((item) => {
                    const node = SVG_NODES[item.id];
                    const isSelected = item.id === branch.id;
                    return (
                      <g
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${item.name}`}
                        onClick={() => setManualBranchId(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setManualBranchId(item.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {isSelected && (
                          <>
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="34"
                              fill="url(#beaconGlow)"
                            />
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="17"
                              fill="none"
                              stroke="#FB923C"
                              strokeWidth="1.5"
                              strokeOpacity="0.7"
                            />
                          </>
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? 8.5 : 6}
                          fill={isSelected ? "#EA580C" : "#94A3B8"}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={node.x + node.labelDx}
                          y={node.y + node.labelDy}
                          textAnchor="middle"
                          fill={isSelected ? "#FFFFFF" : "#CBD5E1"}
                          fontSize={isSelected ? "13" : "11.5"}
                          fontWeight={isSelected ? "700" : "600"}
                        >
                          {item.city}
                        </text>
                        <text
                          x={node.x + node.labelDx}
                          y={node.y + node.labelDy + 13}
                          textAnchor="middle"
                          fill={isSelected ? "#FDBA74" : "#64748B"}
                          fontSize="10"
                          fontWeight="600"
                        >
                          {item.phoneDisplay}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="relative z-10 px-6 pb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <span>
                  Selected:{" "}
                  <strong className="text-white">{branch.name}</strong>
                </span>
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-orange-300 hover:text-orange-200 font-semibold"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          ) : (
            <div className="relative flex-1 min-h-[360px] lg:min-h-[430px] bg-slate-100">
              <iframe
                key={branch.id}
                title={`Roof Chiefs Street Map — ${branch.name}`}
                src={streetMapSrc}
                className="w-full h-full min-h-[360px] lg:min-h-[430px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-3 left-3 bg-[#0A1F3C]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-full text-xs font-medium shadow-lg border border-white/15">
                Interactive Street View • {branch.name}
              </div>
            </div>
          )}
        </div>

        {/* Vertical Refractive Glass Divider */}
        <div aria-hidden="true" className="hidden lg:block glass-divider-v" />

        {/* Right: Frosted Glass Branch Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/25 text-xs font-bold">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                {openStatus.label}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0A1F3C]">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                4.9 Google Rated
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0A1F3C]">
                {branch.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {branch.localSummary}
              </p>
            </div>

            <div className="glass-divider-h" />

            <div className="space-y-2.5 text-sm">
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
              <div className="flex items-start gap-2.5 text-xs text-slate-600 pt-0.5">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{branch.stormZoneNote}</span>
              </div>
            </div>

            {/* Communities Covered */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Local Communities Served
              </p>
              <div className="flex flex-wrap gap-1.5">
                {branch.neighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/75 border border-white text-slate-700 shadow-2xs"
                  >
                    {hood}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="glass-divider-h" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={branch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-white text-[#0A1F3C] text-xs font-bold shadow-2xs transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>Google Directions</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
              <Link
                href={`/locations/${branch.id}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-[0_8px_20px_-6px_rgba(234,88,12,0.5)] transition-all"
              >
                <span>{branch.city} Service Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
