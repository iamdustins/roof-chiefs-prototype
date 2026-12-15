"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CloudHail,
  CreditCard,
  Download,
  LayoutDashboard,
  Bell,
} from "lucide-react";
import { BRANCHES, type BranchId } from "@/data/roofChiefs";
import { useLeadContext } from "@/components/LeadContext";
import {
  COVERAGE,
  REPRESENTATIVES,
  STATUS_OPTIONS,
  setStage,
  type LeadRecord,
  type LeadStatus,
} from "@/data/demoLeads";

const STATUS_STYLES: Record<LeadStatus, string> = {
  New: "bg-orange-500/12 text-[#C2410C] border-orange-500/30",
  Assigned: "bg-blue-50 text-blue-800 border-blue-200",
  Closed: "bg-slate-100 text-slate-800 border-slate-200",
  "Inspection Requested": "bg-orange-50 text-orange-800 border-orange-200",
  "Inspection Completed": "bg-teal-50 text-teal-800 border-teal-200",
  "Inspection Confirmed": "bg-sky-500/12 text-sky-800 border-sky-500/30",
  "Estimate Sent": "bg-indigo-500/12 text-indigo-800 border-indigo-500/30",
  Won: "bg-emerald-500/12 text-emerald-800 border-emerald-500/30",
};

export default function AdminLeadInboxPage() {
  const { leads, saveLead, sessionOnlyInMemory, resetRequest } =
    useLeadContext();
  const [unassigned, setUnassigned] = useState(false);
  const latest = leads[0];
  const [branchFilter, setBranchFilter] = useState<"all" | BranchId>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  function assign(lead: LeadRecord, name: string) {
    const assignedRepresentative =
      REPRESENTATIVES.find((rep) => rep === name) ?? null;
    let status = lead.status;
    if (
      assignedRepresentative &&
      ["New", "Inspection Requested"].includes(status)
    )
      status = "Assigned";
    if (!assignedRepresentative && status === "Assigned") {
      status =
        lead.appointmentStatus === "Not requested"
          ? "New"
          : "Inspection Requested";
    }
    saveLead({ ...lead, assignedRepresentative, status });
  }

  function exportCsv() {
    const columns: (keyof LeadRecord)[] = [
      "confirmationId",
      "name",
      "phone",
      "email",
      "address",
      "branchName",
      "serviceLabel",
      "propertyType",
      "insuranceClaim",
      "financingInterest",
      "preferredDate",
      "preferredWindow",
      "status",
      "inspectionExperience",
      "preferredContactMethod",
      "homeownerPresence",
      "arrivalNotification",
      "propertyAccessAuthorized",
      "accessInstructions",
      "findingsDeliveryMethod",
      "estimateRequested",
      "salesFollowUpPreference",
      "addressVerificationStatus",
      "coverageStatus",
      "mapSuggested",
      "callbackRequested",
      "noCalls",
      "appointmentStatus",
      "assignedRepresentative",
      "leadSource",
      "demoMode",
      "notes",
      "createdAt",
    ];
    const rows = filtered.map((lead) =>
      columns.map((key) => {
        const value = String(lead[key] ?? "");
        // Keep user-entered text inert in spreadsheets.
        return /^\s*[=+@-]/.test(value) ? "'" + value : value;
      }),
    );
    const csv = [columns, ...rows]
      .map((row) =>
        row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "roof-chiefs-demo-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = leads.filter((item) => {
    if (unassigned && item.assignedRepresentative) return false;
    if (branchFilter !== "all" && item.branchId !== branchFilter) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    return true;
  });

  const metrics = {
    total: leads.length,
    stormClaims: leads.filter((l) => l.insuranceClaim).length,
    financing: leads.filter((l) => l.financingInterest).length,
    scheduledOrWon: leads.filter(
      (l) => l.status === "Inspection Confirmed" || l.status === "Won",
    ).length,
  };

  return (
    <div
      data-owner-demo=""
      className="ambient-canvas min-h-screen py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to website</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <LayoutDashboard className="w-7 h-7 text-[#0A1F3C]" />
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C]">
                Lead Command Center • Demo
              </h1>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Business Owner Experience • Fictional records in this tab only. No
              CRM sync, calendar events, emails or texts.
            </p>
            {sessionOnlyInMemory && (
              <p role="alert">
                Storage is blocked. Reloading clears your demo changes.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0A1F3C] hover:bg-[#13315C] text-white text-xs font-bold shadow-md cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Simulated owner notification */}
        <div className="glass-pane-dark rounded-3xl p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] flex items-center justify-center shrink-0 shadow-md">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold uppercase text-orange-200">
                Owner notification preview • Simulated
              </h2>
              {latest && (
                <div className="text-sm text-slate-100 mt-2 space-y-1 wrap-anywhere">
                  <p>
                    {latest.inspectionExperience === COVERAGE
                      ? latest.callbackRequested
                        ? `Callback requested by ${latest.name}`
                        : "New coverage check"
                      : `New ${latest.serviceLabel} request from ${latest.name || latest.email || latest.phone}`}{" "}
                    • {latest.confirmationId}
                  </p>
                  <p>
                    {latest.inspectionExperience} • {latest.branchName}
                  </p>
                  {latest.inspectionExperience === COVERAGE && (
                    <p>
                      Property • {latest.address} • {latest.coverageStatus}
                    </p>
                  )}
                  {latest.preferredDate && (
                    <p>
                      Inspection address • {latest.address} • Requested{" "}
                      {latest.preferredDate} • {latest.preferredWindow} CT
                    </p>
                  )}
                  <p>
                    {latest.noCalls && (
                      <strong className="text-orange-200">
                        No phone calls •{" "}
                      </strong>
                    )}
                    {latest.inspectionExperience === COVERAGE
                      ? latest.callbackRequested
                        ? `Call ${latest.phone}`
                        : latest.noCalls
                          ? "Address only"
                          : "No callback requested"
                      : `Reply by ${latest.preferredContactMethod?.toLowerCase()}`}{" "}
                    • Sales follow-up{" "}
                    {latest.salesFollowUpPreference.toLowerCase()}
                  </p>
                </div>
              )}
            </div>
          </div>
          <Link
            href="/#free-inspection"
            onClick={() => {
              resetRequest();
              setUnassigned(false);
              setStatusFilter("all");
              setBranchFilter("all");
            }}
            className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-md"
          >
            <span>Try a homeowner request</span>
          </Link>
        </div>

        {/* Frosted KPI Strip Divided by Vertical Hairlines */}
        <div className="glass-pane rounded-3xl p-6">
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-6 items-center">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Total Pipeline Leads
              </p>
              <p className="font-display text-4xl font-extrabold text-[#0A1F3C] mt-1">
                {metrics.total}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:block glass-divider-v h-12"
            />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Hail / Storm Claims
              </p>
              <p className="font-display text-4xl font-extrabold text-[#EA580C] mt-1">
                {metrics.stormClaims}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:block glass-divider-v h-12"
            />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Financing Inquiries
              </p>
              <p className="font-display text-4xl font-extrabold text-[#0A1F3C] mt-1">
                {metrics.financing}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden lg:block glass-divider-v h-12"
            />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Confirmed / Won
              </p>
              <p className="font-display text-4xl font-extrabold text-emerald-600 mt-1">
                {metrics.scheduledOrWon}
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-pane flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase text-slate-400 mr-1">
              Branch:
            </span>
            <button
              type="button"
              aria-pressed={branchFilter === "all"}
              onClick={() => setBranchFilter("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                branchFilter === "all"
                  ? "bg-[#0A1F3C] text-white"
                  : "bg-white/75 text-slate-700"
              }`}
            >
              All Texas
            </button>
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={branchFilter === b.id}
                onClick={() => setBranchFilter(b.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  branchFilter === b.id
                    ? "bg-[#0A1F3C] text-white"
                    : "bg-white/75 text-slate-700"
                }`}
              >
                {b.city}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                className="accent-orange-600 size-4"
                checked={unassigned}
                onChange={(e) => setUnassigned(e.target.checked)}
              />
              Unassigned only
            </label>
            <span className="text-xs font-bold uppercase text-slate-400">
              Stage:
            </span>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | LeadStatus)
              }
              aria-label="Filter by pipeline stage"
              className="px-3.5 py-1.5 rounded-full border border-white bg-white/90 text-xs font-semibold text-slate-800 shadow-2xs"
            >
              <option value="all">All Stages</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Frosted Glass Lead Rows */}
        <div className="space-y-3.5">
          {!filtered.length && (
            <p className="text-sm text-slate-600">
              No demo leads match these filters.
            </p>
          )}
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="glass-pane rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 min-w-0 wrap-anywhere">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/85 border border-white text-slate-700">
                    {lead.confirmationId}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A1F3C]">
                    {lead.name ||
                      (lead.inspectionExperience === COVERAGE
                        ? "Address only"
                        : "Information inquiry")}
                  </h3>
                  {lead.noCalls && (
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-900">
                      No phone calls
                    </span>
                  )}
                  {lead.isDemoSeed && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600">
                      Sample Record
                    </span>
                  )}
                  {lead.insuranceClaim && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/12 text-amber-800 border border-amber-500/25">
                      <CloudHail className="w-3 h-3" />
                      Storm Claim
                    </span>
                  )}
                  {lead.financingInterest && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/12 text-emerald-800 border border-emerald-500/25">
                      <CreditCard className="w-3 h-3" />
                      Financing
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#0A1F3C] font-bold">
                  {lead.inspectionExperience} • {lead.serviceLabel}
                </p>
                <p className="text-xs text-slate-700">
                  {lead.branchName} • {lead.leadSource}
                </p>
                <p className="text-sm text-slate-700">
                  {lead.preferredContactMethod ? (
                    <strong>
                      {lead.inspectionExperience === COVERAGE
                        ? "Callback requested"
                        : lead.preferredContactMethod}{" "}
                      •{" "}
                    </strong>
                  ) : (
                    "No contact details yet"
                  )}
                  {[
                    lead.phone && lead.noCalls
                      ? lead.phone + " (texts only)"
                      : lead.phone,
                    lead.email,
                  ]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
                <div className="text-xs text-slate-700 leading-relaxed">
                  <p>
                    Appointment <strong>{lead.appointmentStatus}</strong> •
                    Sales follow-up{" "}
                    <strong>{lead.salesFollowUpPreference}</strong>
                  </p>
                  {lead.inspectionExperience === COVERAGE && (
                    <p>
                      <strong>Property</strong> • {lead.address} •{" "}
                      {lead.coverageStatus}
                      {lead.mapSuggested && " • Map suggestion"}
                    </p>
                  )}
                  {lead.callbackRequested &&
                    lead.inspectionExperience !== COVERAGE && (
                      <p>
                        <strong>Callback requested</strong> • {lead.phone}
                      </p>
                    )}
                  {lead.appointmentStatus !== "Not requested" && (
                    <>
                      <p>
                        <strong>Inspection address</strong> • {lead.address} •{" "}
                        {lead.propertyType} (
                        {lead.addressVerificationStatus === "Verified"
                          ? "Demo verified"
                          : lead.mapSuggested
                            ? "Map suggestion • Verify before visiting"
                            : "Manual • Verify before visiting"}
                        )
                      </p>
                      <p>
                        {lead.preferredDate} • {lead.preferredWindow} CT •{" "}
                        {lead.estimatedRange}
                      </p>
                      <p>
                        Access{" "}
                        <strong>
                          {lead.propertyAccessAuthorized
                            ? "Authorized"
                            : "Pending"}
                        </strong>{" "}
                        • Homeowner present {lead.homeownerPresence} • Arrival
                        notice {lead.arrivalNotification}
                      </p>
                      {lead.accessInstructions && (
                        <p>
                          <strong>Access instructions</strong> •{" "}
                          {lead.accessInstructions}
                        </p>
                      )}
                      <p>
                        Findings by {lead.findingsDeliveryMethod} • Estimate
                        requested {lead.estimateRequested ? "Yes" : "No"}
                      </p>
                    </>
                  )}
                </div>
                {lead.notes && (
                  <p className="text-xs text-slate-600 bg-white/60 rounded-xl px-3.5 py-2 border border-white mt-2">
                    {lead.notes}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3 shrink-0 text-xs font-bold text-slate-700 lg:w-60">
                <label>
                  Representative
                  <select
                    className="block mt-1 p-3 w-full rounded-full border border-slate-200 bg-white"
                    aria-label={`Representative for ${lead.name || lead.confirmationId}`}
                    value={lead.assignedRepresentative ?? ""}
                    onChange={(e) => assign(lead, e.target.value)}
                  >
                    <option value="">Unassigned</option>
                    {REPRESENTATIVES.map((rep) => (
                      <option key={rep}>{rep}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Pipeline stage
                  <select
                    aria-label={`Pipeline status for ${lead.name || lead.confirmationId}`}
                    value={lead.status}
                    onChange={(e) =>
                      saveLead(setStage(lead, e.target.value as LeadStatus))
                    }
                    className={`block mt-1 w-full p-3 rounded-full border text-xs font-bold cursor-pointer ${STATUS_STYLES[lead.status]}`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option
                        key={st}
                        value={st}
                        disabled={
                          (st === "Assigned" && !lead.assignedRepresentative) ||
                          (st.startsWith("Inspection") &&
                            lead.appointmentStatus === "Not requested")
                        }
                      >
                        {st}
                      </option>
                    ))}
                  </select>
                  {lead.status === "Won" && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1" />
                  )}
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
