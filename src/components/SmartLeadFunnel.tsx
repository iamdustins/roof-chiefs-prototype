"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CloudHail,
  Home,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BRANCHES,
  SERVICES,
  getBranchById,
  type BranchId,
  type ServiceSlug,
} from "@/data/roofChiefs";
import type { AddressLookupResult } from "@/app/api/address-lookup/route";
import type { LeadRecord } from "@/app/api/leads/route";
import { useLeadContext } from "@/components/LeadContext";

const SESSION_LEADS_KEY = "rc_demo_submitted_leads";

const TIME_WINDOWS = [
  "Morning (8:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
  "Urgent Leak / Emergency Tarping",
];

export function SmartLeadFunnel({
  defaultService,
  defaultBranchId,
}: {
  defaultService?: ServiceSlug;
  defaultBranchId?: BranchId;
}) {
  const {
    selectedProperty,
    setSelectedProperty,
    selectedService,
    setSelectedService,
    financingInterest,
    setFinancingInterest,
    estimatedLoanAmount,
  } = useLeadContext();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceOverride, setServiceOverride] = useState<ServiceSlug | null>(null);
  const [propertyType, setPropertyType] = useState<"Residential" | "Commercial">(
    "Residential"
  );
  const [insuranceClaim, setInsuranceClaim] = useState(false);

  const [addressOverride, setAddressOverride] = useState<string | null>(null);
  const [addressSuggestions, setAddressSuggestions] = useState<
    AddressLookupResult[]
  >([]);
  const [lookupBusy, setLookupBusy] = useState(false);
  const [branchOverride, setBranchOverride] = useState<BranchId | null>(null);
  const [preferredDate, setPreferredDate] = useState("2026-11-23");
  const [preferredWindow, setPreferredWindow] = useState(TIME_WINDOWS[0]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [financingOverride, setFinancingOverride] = useState<boolean | null>(null);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedLead, setSubmittedLead] = useState<LeadRecord | null>(null);

  const service = serviceOverride ?? defaultService ?? selectedService ?? "roofing";
  const addressInput =
    addressOverride ?? selectedProperty?.formattedAddress ?? "";
  const branchId =
    branchOverride ?? selectedProperty?.branchId ?? defaultBranchId ?? "san-antonio";
  const wantFinancing = financingOverride ?? financingInterest;

  useEffect(() => {
    const trimmed = addressInput.trim();
    if (trimmed.length < 3 || selectedProperty?.formattedAddress === trimmed) {
      return;
    }

    const timer = setTimeout(async () => {
      setLookupBusy(true);
      try {
        const res = await fetch(
          `/api/address-lookup?q=${encodeURIComponent(trimmed)}`
        );
        if (res.ok) {
          const data = (await res.json()) as {
            results?: AddressLookupResult[];
          };
          setAddressSuggestions(data.results ?? []);
        }
      } catch {
        setAddressSuggestions([]);
      } finally {
        setLookupBusy(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [addressInput, selectedProperty?.formattedAddress]);

  const matchedBranch = getBranchById(branchId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please enter both your name and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const combinedNotes = [
        notes.trim(),
        wantFinancing
          ? `Interested in monthly financing (estimator ~$${estimatedLoanAmount.toLocaleString()}).`
          : "",
      ]
        .filter(Boolean)
        .join(" ");

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          address: addressInput.trim() || `${matchedBranch.city}, TX`,
          propertyType,
          service,
          branchId,
          lat: selectedProperty?.lat,
          lon: selectedProperty?.lon,
          insuranceClaim,
          financingInterest: wantFinancing,
          preferredDate,
          preferredWindow,
          notes: combinedNotes,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        lead?: LeadRecord;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.lead) {
        setErrorMsg(data.error || "Unable to submit right now.");
        return;
      }

      setSubmittedLead(data.lead);
      try {
        const prevRaw = sessionStorage.getItem(SESSION_LEADS_KEY);
        const prev = prevRaw ? (JSON.parse(prevRaw) as LeadRecord[]) : [];
        sessionStorage.setItem(
          SESSION_LEADS_KEY,
          JSON.stringify([data.lead, ...prev])
        );
      } catch {
        // Ignore sessionStorage restrictions
      }
    } catch {
      setErrorMsg("Network error submitting request. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedLead) {
    return (
      <div className="glass-pane rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Inspection Request Confirmed
              </span>
              <h3 className="font-display text-3xl font-extrabold uppercase text-[#0A1F3C] mt-0.5">
                You&apos;re On Our Texas Dispatch Board!
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Confirmation ID:{" "}
                <strong className="text-[#0A1F3C]">
                  {submittedLead.confirmationId}
                </strong>{" "}
                • Routed to{" "}
                <strong className="text-[#EA580C]">
                  {submittedLead.branchName}
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmittedLead(null);
              setStep(1);
            }}
            className="text-xs font-semibold text-slate-500 hover:text-[#0A1F3C] underline self-start sm:self-center cursor-pointer"
          >
            Submit another address
          </button>
        </div>

        <div className="glass-divider-h" />

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-5 text-sm items-stretch">
          <div className="py-1">
            <p className="text-xs font-bold uppercase text-slate-400">
              Property &amp; Service
            </p>
            <p className="font-bold text-[#0A1F3C] mt-1">
              {submittedLead.serviceLabel} ({submittedLead.propertyType})
            </p>
            <p className="text-xs text-slate-600 mt-1">{submittedLead.address}</p>
          </div>

          <div aria-hidden="true" className="hidden md:block glass-divider-v" />

          <div className="py-1">
            <p className="text-xs font-bold uppercase text-slate-400">
              Preferred Window
            </p>
            <p className="font-bold text-[#0A1F3C] mt-1">
              {submittedLead.preferredDate}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {submittedLead.preferredWindow}
            </p>
          </div>

          <div aria-hidden="true" className="hidden md:block glass-divider-v" />

          <div className="py-1">
            <p className="text-xs font-bold uppercase text-slate-400">
              Direct Branch Line
            </p>
            <a
              href={`tel:${submittedLead.branchPhone.replace(/\D/g, "")}`}
              className="font-bold text-[#EA580C] text-base mt-1 inline-flex items-center gap-1.5 hover:underline"
            >
              <Phone className="w-4 h-4" />
              {submittedLead.branchPhone}
            </a>
            <p className="text-xs text-slate-600 mt-1">
              Typical range: {submittedLead.estimatedRange}
            </p>
          </div>
        </div>

        <div className="glass-divider-h" />

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
          <a
            href={submittedLead.googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0A1F3C] hover:bg-[#13315C] text-white text-sm font-bold shadow-md transition-colors"
          >
            <Calendar className="w-4 h-4 text-orange-400" />
            <span>Add Inspection to Google Calendar</span>
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.5)] transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>View Live in Lead Command Center →</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-pane rounded-3xl overflow-hidden"
    >
      {/* Smoked Glass Step Header */}
      <div className="ambient-dark text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
            30-Second Smart Estimate Funnel
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase mt-0.5">
            Schedule Your Free Inspection &amp; Photo Report
          </h3>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center gap-2 shrink-0">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num as 1 | 2 | 3)}
              className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center transition-all cursor-pointer border ${
                step === num
                  ? "bg-[#EA580C] border-orange-300 text-white shadow-[0_0_16px_rgba(234,88,12,0.6)]"
                  : step > num
                  ? "bg-emerald-500 border-emerald-300 text-white"
                  : "bg-white/10 border-white/20 text-slate-300"
              }`}
            >
              {step > num ? "✓" : num}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-divider-h-dark" />

      <div className="p-6 sm:p-8 space-y-6">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <p className="text-sm font-bold text-[#0A1F3C] mb-3">
                1. What can Roof Chiefs help you with?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SERVICES.map((item) => {
                  const active = service === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => {
                        setServiceOverride(item.slug);
                        setSelectedService(item.slug);
                      }}
                      className={`text-left p-4 rounded-2xl transition-all cursor-pointer ${
                        active
                          ? "bg-white border-2 border-[#EA580C] shadow-[0_14px_30px_-10px_rgba(234,88,12,0.28)]"
                          : "bg-white/60 hover:bg-white/90 border border-white shadow-2xs"
                      }`}
                    >
                      <div className="font-display text-xl font-bold uppercase text-[#0A1F3C]">
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        {item.startingEstimate}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-divider-h" />

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-5 items-center">
              {/* Residential vs Commercial */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Property Type
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(["Residential", "Commercial"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyType(type)}
                      className={`py-2.5 px-3 rounded-xl text-sm font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        propertyType === type
                          ? "bg-[#0A1F3C] text-white shadow-md"
                          : "bg-white/75 text-slate-700 border border-white shadow-2xs"
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div aria-hidden="true" className="hidden sm:block glass-divider-v h-14" />

              {/* Storm / Hail Insurance Toggle */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0A1F3C] inline-flex items-center gap-1.5">
                    <CloudHail className="w-4 h-4 text-[#EA580C]" />
                    Recent Hail or Storm Damage?
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Includes adjuster-ready photo report &amp; walkthrough.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={insuranceClaim}
                  onClick={() => setInsuranceClaim((v) => !v)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    insuranceClaim
                      ? "bg-[#EA580C] text-white shadow-md"
                      : "bg-white/80 text-slate-700 border border-white shadow-2xs"
                  }`}
                >
                  {insuranceClaim ? "Yes — Storm Check" : "No / Unsure"}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.5)] transition-all cursor-pointer"
              >
                <span>Next: Property Address &amp; Window</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Address Input with Live Autocomplete */}
              <div className="relative">
                <label
                  htmlFor="funnel-address"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Texas Property Address
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#EA580C] absolute left-3.5 top-3.5" />
                  <input
                    id="funnel-address"
                    type="text"
                    value={addressInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setAddressOverride(val);
                      if (val.trim().length < 3) {
                        setAddressSuggestions([]);
                      }
                      if (selectedProperty) setSelectedProperty(null);
                    }}
                    placeholder="Street address, city, or TX ZIP..."
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                  />
                  {lookupBusy && (
                    <Loader2 className="w-4 h-4 animate-spin text-[#EA580C] absolute right-3.5 top-3.5" />
                  )}
                </div>

                {addressSuggestions.length > 0 && (
                  <ul className="absolute left-0 right-0 mt-1 bg-white/95 backdrop-blur-xl border border-white rounded-xl shadow-xl z-20 max-h-52 overflow-y-auto divide-y divide-slate-100">
                    {addressSuggestions.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setAddressOverride(item.formattedAddress);
                            setBranchOverride(item.branchId);
                            setAddressSuggestions([]);
                            setSelectedProperty({
                              formattedAddress: item.formattedAddress,
                              branchId: item.branchId,
                              branchName: item.branchName,
                              branchPhone: item.branchPhone,
                              stormZoneNote: item.stormZoneNote,
                              lat: item.lat,
                              lon: item.lon,
                            });
                          }}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-orange-50 text-xs sm:text-sm cursor-pointer"
                        >
                          <div className="font-semibold text-[#0A1F3C]">
                            {item.formattedAddress}
                          </div>
                          <div className="text-xs text-slate-500">
                            Matched: {item.branchName}
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Branch Selector */}
              <div>
                <label
                  htmlFor="funnel-branch"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Nearest Roof Chiefs Service Branch
                </label>
                <select
                  id="funnel-branch"
                  value={branchId}
                  onChange={(e) => setBranchOverride(e.target.value as BranchId)}
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} — {b.phoneDisplay}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="funnel-date"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Preferred Inspection Date
                </label>
                <input
                  id="funnel-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>

              <div>
                <label
                  htmlFor="funnel-window"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Arrival Window
                </label>
                <select
                  id="funnel-window"
                  value={preferredWindow}
                  onChange={(e) => setPreferredWindow(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                >
                  {TIME_WINDOWS.map((win) => (
                    <option key={win} value={win}>
                      {win}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/75 border border-white text-sm font-semibold text-slate-700 hover:bg-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.5)] transition-all cursor-pointer"
              >
                <span>Next: Contact Info</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="lead-name"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John & Maria Garcia"
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Mobile Phone *
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(210) 555-0199"
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-email"
                  className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-3 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="lead-notes"
                className="block text-sm font-bold text-[#0A1F3C] mb-1.5"
              >
                Project Notes (optional)
              </label>
              <textarea
                id="lead-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any active leaks, shingle/metal preference, gate code, or storm date..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-white bg-white/85 shadow-[inset_0_2px_6px_rgba(10,31,60,0.06)] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              />
            </div>

            <label className="flex items-start gap-3 p-4 rounded-2xl bg-white/60 border border-white cursor-pointer">
              <input
                type="checkbox"
                checked={wantFinancing}
                onChange={(e) => {
                  setFinancingOverride(e.target.checked);
                  setFinancingInterest(e.target.checked);
                }}
                className="mt-1 w-4 h-4 accent-[#EA580C]"
              />
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-[#0A1F3C]">
                  Include monthly financing &amp; $0-down options with my quote
                </span>
                <p className="text-slate-500 mt-0.5">
                  Explore 12-month same-as-cash promotional or fixed monthly payment
                  plans alongside your written inspection scope.
                </p>
              </div>
            </label>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/75 border border-white text-sm font-semibold text-slate-700 hover:bg-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <div className="flex flex-col sm:items-end gap-1.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] disabled:opacity-60 text-white text-sm font-bold shadow-[0_10px_24px_-6px_rgba(234,88,12,0.5)] transition-all cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Booking Inspection...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Confirm Free Inspection Request</span>
                    </>
                  )}
                </button>
                <span className="text-[11px] text-slate-500">
                  Routes directly to {matchedBranch.name} ({matchedBranch.phoneDisplay})
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
