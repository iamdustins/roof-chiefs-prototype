"use client";

import React, { useMemo, useState } from "react";
import { Building2, CheckCircle2, ExternalLink, Quote, Star } from "lucide-react";
import { BRAND, REVIEWS, type ReviewItem } from "@/data/roofChiefs";

const CATEGORIES: Array<"All" | ReviewItem["category"]> = [
  "All",
  "Hail & Insurance",
  "Roof Replacement",
  "Commercial",
  "Exteriors & Solar",
];

function GoogleGMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return REVIEWS;
    return REVIEWS.filter((r) => r.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Google Summary Card */}
      <div className="rounded-2xl bg-[#0A1F3C] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="bg-white rounded-2xl p-4 inline-flex items-center gap-3.5 text-slate-900 shadow-md self-start">
            <GoogleGMark />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Google Reviews
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-extrabold text-[#0A1F3C]">
                  {BRAND.googleRating}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  / 5.0
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-5 h-5 text-amber-400 fill-amber-400"
                />
              ))}
              <span className="ml-2 text-sm font-bold text-white">
                Rated {BRAND.googleRating}★ Across Texas
              </span>
            </div>
            <p className="text-sm text-slate-300 max-w-xl">
              Homeowners and property managers highlight spotless magnetic nail
              cleanups, honest insurance claim documentation, and transparent
              project timelines.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={BRAND.social.googleReviewsSearch}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors"
          >
            <span>Read Live on Google</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={BRAND.social.googleReviewsSearch}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors"
          >
            <span>Leave a Google Review</span>
          </a>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#EA580C] text-white border-[#EA580C]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-slate-500">
          Showing {filtered.length} verified Texas reviews
        </span>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((rev) => (
          <article
            key={rev.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-[#C2410C] border border-orange-200">
                  {rev.projectTag}
                </span>
              </div>

              <div className="relative">
                <Quote className="w-5 h-5 text-slate-200 mb-1" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-[#0A1F3C]">{rev.author}</p>
                <p className="text-slate-500">{rev.city}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {rev.dateLabel}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Commercial Property Collaborations (Clean & Typo-Free) */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EA580C] mb-2">
          <Building2 className="w-4 h-4" />
          <span>Trusted Commercial &amp; Multi-Family Collaborations</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {BRAND.commercialPartners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-xl p-5 border border-slate-200/80"
            >
              <h4 className="font-display text-xl font-bold text-[#0A1F3C]">
                {partner.name}
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {partner.scope}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
