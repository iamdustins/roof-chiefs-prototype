"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Clock,
  LayoutDashboard,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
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
    label: "Mon–Fri 8 AM–8 PM CT • 24/7 Emergency",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const info = isBranchOpenNow(new Date());
      setStatus({ isOpen: info.isOpen, label: info.label });
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const activePhone =
    selectedProperty?.branchPhone ?? BRAND.primaryPhoneDisplay;
  const activePhoneHref = selectedProperty?.branchPhone
    ? `tel:${selectedProperty.branchPhone.replace(/\D/g, "")}`
    : BRAND.primaryPhoneHref;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Slim Deep Navy Utility Strip */}
      <div className="bg-[#0A1F3C] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:inline-flex items-center gap-1.5 truncate text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
              San Antonio • Austin • Houston • Cuero
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-white truncate">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  status.isOpen ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <Clock className="w-3 h-3 text-slate-300 shrink-0 hidden sm:inline" />
              <span className="truncate">{status.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Lead Inbox Demo</span>
            </Link>
            <a
              href={activePhoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-orange-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>{activePhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Sticky Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Exact Preserved Roof Chiefs Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
            aria-label="Roof Chiefs Home"
          >
            <img
              src="/images/roof-chiefs-logo.jpg"
              alt="Roof Chiefs TX Inc - Roofing, Solar, Siding, Gutters"
              className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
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
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-slate-100 inline-flex items-center gap-1 transition-colors"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-2">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="text-sm font-semibold text-[#0A1F3C] group-hover:text-[#EA580C]">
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
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-slate-100 inline-flex items-center gap-1 transition-colors"
              >
                <span>Texas Locations</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              {locationsOpen && (
                <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-2">
                    {BRANCHES.map((branch) => (
                      <Link
                        key={branch.id}
                        href={`/locations/${branch.id}`}
                        onClick={() => setLocationsOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#0A1F3C] group-hover:text-[#EA580C]">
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
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-slate-100 transition-colors"
            >
              Financing
            </Link>

            <Link
              href="/#reviews"
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-slate-100 transition-colors"
            >
              Reviews (4.9★)
            </Link>

            <Link
              href="/#storm-claims"
              className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0A1F3C] hover:bg-slate-100 transition-colors"
            >
              Hail Claims
            </Link>
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/financing"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-[#0A1F3C] hover:border-[#0A1F3C] hover:bg-slate-50 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
              <span>Payment Est.</span>
            </Link>
            <button
              type="button"
              onClick={() => jumpToFunnel()}
              className="px-4 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Free Inspection
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-5 shadow-lg">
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
                  className="px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#0A1F3C] hover:bg-orange-50 hover:text-[#EA580C]"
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
                  className="px-3 py-2 rounded-lg bg-slate-50 text-sm font-semibold text-[#0A1F3C]"
                >
                  <div>{b.city}</div>
                  <div className="text-xs text-[#EA580C] font-medium">
                    {b.phoneDisplay}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <Link
              href="/financing"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-slate-100 text-sm font-semibold text-[#0A1F3C] text-center"
            >
              Financing Calculator & Plans
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 text-center"
            >
              Team Lead Command Center (Demo)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
