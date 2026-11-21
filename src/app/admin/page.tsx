"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CloudHail,
  CreditCard,
  Download,
  ExternalLink,
  LayoutDashboard,
  RefreshCw,
  Webhook,
} from "lucide-react";
import { BRANCHES, type BranchId } from "@/data/roofChiefs";
import type { LeadRecord, LeadStatus } from "@/app/api/leads/route";

const SESSION_LEADS_KEY = "rc_demo_submitted_leads";
const STATUS_OPTIONS: LeadStatus[] = [
  "New",
  "Inspection Scheduled",
  "Estimate Sent",
  "Won",
];

const STATUS_STYLES: Record<LeadStatus, string> = {
  New: "bg-orange-50 text-[#C2410C] border-orange-200",
  "Inspection Scheduled": "bg-sky-50 text-sky-800 border-sky-200",
  "Estimate Sent": "bg-indigo-50 text-indigo-800 border-indigo-200",
  Won: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export default function AdminLeadInboxPage() {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [webhookConfigured, setWebhookConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [branchFilter, setBranchFilter] = useState<"all" | BranchId>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function loadLeadsFromServer(): Promise<{
    merged: LeadRecord[];
    webhookConfigured: boolean;
  }> {
    const res = await fetch("/api/leads", { cache: "no-store" });
    const data = (await res.json()) as {
      leads?: LeadRecord[];
      webhookConfigured?: boolean;
    };
    const serverLeads = data.leads ?? [];

    let merged = serverLeads;
    try {
      const localRaw = sessionStorage.getItem(SESSION_LEADS_KEY);
      const localLeads = localRaw
        ? (JSON.parse(localRaw) as LeadRecord[])
        : [];
      const serverIds = new Set(serverLeads.map((l) => l.confirmationId));
      const missingLocal = localLeads.filter(
        (l) => !serverIds.has(l.confirmationId)
      );
      merged = [...missingLocal, ...serverLeads];
    } catch {
      // Ignore sessionStorage restrictions
    }

    return {
      merged,
      webhookConfigured: Boolean(data.webhookConfigured),
    };
  }

  async function fetchLeads() {
    setLoading(true);
    try {
      const result = await loadLeadsFromServer();
      setLeads(result.merged);
      setWebhookConfigured(result.webhookConfigured);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    loadLeadsFromServer()
      .then((result) => {
        if (!cancelled) {
          setLeads(result.merged);
          setWebhookConfigured(result.webhookConfigured);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function updateStatus(lead: LeadRecord, nextStatus: LeadStatus) {
    setUpdatingId(lead.id);
    setLeads((prev) =>
      prev.map((item) =>
        item.id === lead.id ? { ...item, status: nextStatus } : item
      )
    );

    try {
      sessionStorage.setItem(
        SESSION_LEADS_KEY,
        JSON.stringify(
          leads
            .filter((l) => !l.isDemoSeed)
            .map((l) =>
              l.id === lead.id ? { ...l, status: nextStatus } : l
            )
        )
      );
    } catch {
      // Ignore
    }

    try {
      await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: lead.id, status: nextStatus }),
      });
    } finally {
      setUpdatingId(null);
    }
  }

  function exportCsv() {
    const headers = [
      "ConfirmationID",
      "Name",
      "Phone",
      "Email",
      "Address",
      "Branch",
      "Service",
      "PropertyType",
      "StormClaim",
      "FinancingInterest",
      "PreferredDate",
      "Window",
      "Status",
    ];
    const rows = filtered.map((l) => [
      l.confirmationId,
      l.name,
      l.phone,
      l.email,
      l.address,
      l.branchName,
      l.serviceLabel,
      l.propertyType,
      String(l.insuranceClaim),
      String(l.financingInterest),
      l.preferredDate,
      l.preferredWindow,
      l.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "roof-chiefs-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = leads.filter((item) => {
    if (branchFilter !== "all" && item.branchId !== branchFilter) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    return true;
  });

  const metrics = {
    total: leads.length,
    stormClaims: leads.filter((l) => l.insuranceClaim).length,
    financing: leads.filter((l) => l.financingInterest).length,
    scheduledOrWon: leads.filter(
      (l) => l.status === "Inspection Scheduled" || l.status === "Won"
    ).length,
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <LayoutDashboard className="w-7 h-7 text-[#0A1F3C]" />
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#0A1F3C]">
                Roof Chiefs Lead Command Center
              </h1>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Live interactive pitch demo showing how leads submitted on your
              independent website route by Texas branch—without paying Thryv
              website rent.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={fetchLeads}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A1F3C] hover:bg-[#13315C] text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* CRM / Thryv Bridge Status Banner */}
        <div className="rounded-2xl bg-[#0A1F3C] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EA580C] flex items-center justify-center shrink-0">
              <Webhook className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold uppercase">
                  Independent Ownership + CRM Webhook Bridge
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {webhookConfigured ? "Webhook Connected" : "Ready to Connect"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
                Keep your own fast independent website and pipe every new form
                submission directly into JobNimbus, AccuLynx, Thryv CRM, Slack,
                or Google Sheets via <code className="text-orange-300">CRM_WEBHOOK_URL</code>.
              </p>
            </div>
          </div>
          <Link
            href="/#free-inspection"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold"
          >
            <span>+ Submit Test Lead</span>
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <p className="text-xs font-bold uppercase text-slate-400">
              Total Pipeline Leads
            </p>
            <p className="font-display text-4xl font-extrabold text-[#0A1F3C] mt-1">
              {metrics.total}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <p className="text-xs font-bold uppercase text-slate-400">
              Hail / Storm Claims
            </p>
            <p className="font-display text-4xl font-extrabold text-[#EA580C] mt-1">
              {metrics.stormClaims}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <p className="text-xs font-bold uppercase text-slate-400">
              Financing Inquiries
            </p>
            <p className="font-display text-4xl font-extrabold text-[#0A1F3C] mt-1">
              {metrics.financing}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <p className="text-xs font-bold uppercase text-slate-400">
              Booked / Won
            </p>
            <p className="font-display text-4xl font-extrabold text-emerald-600 mt-1">
              {metrics.scheduledOrWon}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase text-slate-400 mr-1">
              Branch:
            </span>
            <button
              type="button"
              onClick={() => setBranchFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                branchFilter === "all"
                  ? "bg-[#0A1F3C] text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              All Texas
            </button>
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBranchFilter(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  branchFilter === b.id
                    ? "bg-[#0A1F3C] text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {b.city}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-slate-400">
              Stage:
            </span>
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | LeadStatus)
              }
              aria-label="Filter by pipeline stage"
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white text-slate-800"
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

        {/* Lead Table / Cards */}
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {lead.confirmationId}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A1F3C]">
                    {lead.name}
                  </h3>
                  {lead.isDemoSeed && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                      Sample Record
                    </span>
                  )}
                  {lead.insuranceClaim && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      <CloudHail className="w-3 h-3" />
                      Storm Claim
                    </span>
                  )}
                  {lead.financingInterest && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CreditCard className="w-3 h-3" />
                      Financing
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-700 font-medium">
                  {lead.serviceLabel} ({lead.propertyType}) • {lead.address}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>
                    Branch:{" "}
                    <strong className="text-[#0A1F3C]">
                      {lead.branchName.split("&")[0]}
                    </strong>
                  </span>
                  <span>Phone: {lead.phone}</span>
                  <span>
                    Requested: {lead.preferredDate} ({lead.preferredWindow})
                  </span>
                  <span>Scope: {lead.estimatedRange}</span>
                </div>

                {lead.notes && (
                  <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100 mt-2">
                    {lead.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                <a
                  href={lead.googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0A1F3C]"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>Calendar</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Pipeline status for ${lead.name}`}
                    value={lead.status}
                    disabled={updatingId === lead.id}
                    onChange={(e) =>
                      updateStatus(lead, e.target.value as LeadStatus)
                    }
                    className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                      STATUS_STYLES[lead.status]
                    }`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {lead.status === "Won" && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
