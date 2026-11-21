"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  LayoutDashboard,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BRAND, BRANCHES, SERVICES, isBranchOpenNow } from "@/data/roofChiefs";
import { useLeadContext } from "@/components/LeadContext";

export function Navbar() {
  const { jumpToFunnel, selectedProperty } = useLeadContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
  }>({
    isOpen: true,
    label: "Open Until 8 PM CT",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const info = isBranchOpenNow(new Date());
      setStatus({
        isOpen: info.isOpen,
        label: info.isOpen ? "Open Now • CT" : "24/7 Emergency",
      });
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const activePhone =
    selectedProperty?.branchPhone ?? BRAND.primaryPhoneDisplay;
  const activePhoneHref = selectedProperty?.branchPhone
    ? `tel:${selectedProperty.branchPhone.replace(/\D/g, "")}`
    : BRAND.primaryPhoneHref;

  return (
    <header className="sticky top-0 z-40 bg-white/78 backdrop-blur-2xl border-b border-white/80 shadow-[0_10px_36px_-14px_rgba(10,31,60,0.16)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-3">
          {/* Left: Exact Logo + Hairline Divider + Status Pill */}
          <div className="flex items-center gap-3.5 shrink-0">
            <Link
              href="/"
              className="flex items-center shrink-0 focus:outline-none"
              aria-label="Roof Chiefs Home"
            >
              <img
                src="/images/roof-chiefs-logo.jpg"
                alt="Roof Chiefs TX Inc - Roofing, Solar, Siding, Gutters"
                className="h-11 sm:h-13 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            <span
              aria-hidden="true"
              className="hidden xl:block glass-divider-v h-7 my-auto"
            />

            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/70 border border-slate-200/70 shadow-2xs text-[11px] font-semibold text-[#0A1F3C]">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status.isOpen ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span>{status.label}</span>
            </span>
          </div>

          {/* Center: Clean Airy Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main Navigation"
          >
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-white/70 inline-flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="glass-pane rounded-2xl p-2">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block px-3.5 py-2.5 rounded-xl hover:bg-white/80 transition-colors group"
                      >
                        <div className="text-sm font-bold text-[#0A1F3C] group-hover:text-[#EA580C]">
                          {srv.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {srv.startingEstimate}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setLocationsOpen((v) => !v)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-white/70 inline-flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Locations</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {locationsOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="glass-pane rounded-2xl p-2">
                    {BRANCHES.map((branch) => (
                      <Link
                        key={branch.id}
                        href={`/locations/${branch.id}`}
                        onClick={() => setLocationsOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/80 transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#0A1F3C] group-hover:text-[#EA580C]">
                            {branch.city}
                          </div>
                          <div className="text-xs text-slate-500">
                            {branch.serviceAreaLabel}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-slate-600">
                          {branch.phoneDisplay}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/financing"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-white/70 transition-all"
            >
              Financing
            </Link>

            <Link
              href="/#reviews"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-white/70 transition-all"
            >
              Reviews
            </Link>

            <Link
              href="/#storm-claims"
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-white/70 transition-all"
            >
              Hail Claims
            </Link>
          </nav>

          {/* Right: Hairline Glass Divider + Phone + Lead Inbox + Glowing CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={activePhoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A1F3C] hover:text-[#EA580C] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>{activePhone}</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden md:block glass-divider-v h-6 my-auto"
            />

            <Link
              href="/admin"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0A1F3C] hover:bg-white/70 transition-colors"
              title="Open Live Lead Command Center Demo"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Lead Inbox</span>
            </Link>

            <button
              type="button"
              onClick={() => jumpToFunnel()}
              className="px-4 py-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.5)] transition-all cursor-pointer whitespace-nowrap"
            >
              Free Inspection
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-xl bg-white/80 border border-slate-200/80 text-slate-700 hover:bg-white shadow-2xs"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Frosted Glass Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/70 bg-white/92 backdrop-blur-2xl px-4 py-5 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 pb-3 border-b border-slate-200/70">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {status.label}
            </span>
            <a
              href={activePhoneHref}
              className="inline-flex items-center gap-1 font-bold text-[#EA580C]"
            >
              <Phone className="w-3.5 h-3.5" />
              {activePhone}
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Services
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SERVICES.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200/60 text-sm font-semibold text-[#0A1F3C] hover:text-[#EA580C]"
                >
                  {srv.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Texas Branches
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BRANCHES.map((b) => (
                <Link
                  key={b.id}
                  href={`/locations/${b.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200/60 text-sm font-semibold text-[#0A1F3C]"
                >
                  <div>{b.city}</div>
                  <div className="text-xs text-[#EA580C] font-medium">
                    {b.phoneDisplay}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-200/70">
            <Link
              href="/financing"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-[#0A1F3C] text-sm font-semibold text-white text-center"
            >
              Financing Calculator &amp; Plans
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-slate-100 text-sm font-semibold text-slate-700 text-center"
            >
              Lead Inbox Command Center
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
