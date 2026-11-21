"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, MoveHorizontal, Shield } from "lucide-react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(52);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  function updateFromClientX(clientX: number) {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, Math.round(raw))));
  }

  return (
    <div className="space-y-4">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after roof replacement slider"
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={position}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(5, p - 5));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(95, p + 5));
        }}
        onPointerDown={(e) => {
          draggingRef.current = true;
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border border-slate-200 select-none cursor-ew-resize touch-none bg-slate-900"
      >
        {/* After Image (Full Base Layer) */}
        <img
          src="/images/after-new-roof.jpg"
          alt="After Roof Chiefs upgrade: Class 4 impact-resistant architectural shingles and dark bronze seamless gutters"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Before Image (Clipped Left Layer) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src="/images/before-hail-roof.jpg"
            alt="Before upgrade: weathered Texas shingles showing hail bruising and granule loss"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Corner Labels */}
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#0A1F3C]/90 text-white text-xs font-bold uppercase tracking-wider shadow pointer-events-none">
          Before • Hail Damage
        </span>
        <span className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-[#EA580C]/95 text-white text-xs font-bold uppercase tracking-wider shadow pointer-events-none">
          After • Class 4 Upgrade
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0A1F3C] shadow-xl border-2 border-[#EA580C] flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Bottom Proof Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A1F3C]">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            1–2 Day Turnaround
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A1F3C]">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Full Magnetic Nail Sweep
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A1F3C]">
            <Shield className="w-4 h-4 text-[#EA580C]" />
            $25,000 Good Contractors Guarantee
          </span>
        </div>
        <span className="text-xs text-slate-500">
          Drag slider left or right to compare
        </span>
      </div>
    </div>
  );
}
