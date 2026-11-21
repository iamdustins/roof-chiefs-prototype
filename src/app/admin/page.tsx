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
  New: "bg-orange-500/12 text-[#C2410C] border-orange-500/30",
  "Inspection Scheduled": "bg-sky-500/12 text-sky-800 border-sky-500/30",
  "Estimate Sent": "bg-indigo-500/12 text-indigo-800 border-indigo-500/30",
  Won: "bg-emerald-500/12 text-emerald-800 border-emerald-500/30",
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
    <div className="ambient-canvas min-h-screen py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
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
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/80 hover:bg-white border border-white text-xs font-bold text-slate-700 shadow-2xs cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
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

        {/* Smoked Glass CRM / Thryv Bridge Banner */}
        <div className="glass-pane-dark rounded-3xl p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] flex items-center justify-center shrink-0 shadow-md">
              <Webhook className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold uppercase">
                  Independent Ownership + CRM Webhook Bridge
                </h2>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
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
            className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs font-bold shadow-md"
          >
            <span>+ Submit Test Lead</span>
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
            <div aria-hidden="true" className="hidden lg:block glass-divider-v h-12" />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Hail / Storm Claims
              </p>
              <p className="font-display text-4xl font-extrabold text-[#EA580C] mt-1">
                {metrics.stormClaims}
              </p>
            </div>
            <div aria-hidden="true" className="hidden lg:block glass-divider-v h-12" />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Financing Inquiries
              </p>
              <p className="font-display text-4xl font-extrabold text-[#0A1F3C] mt-1">
                {metrics.financing}
              </p>
            </div>
            <div aria-hidden="true" className="hidden lg:block glass-divider-v h-12" />
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Booked / Won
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
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="glass-pane rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/85 border border-white text-slate-700">
                    {lead.confirmationId}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A1F3C]">
                    {lead.name}
                  </h3>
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
                  <p className="text-xs text-slate-600 bg-white/60 rounded-xl px-3.5 py-2 border border-white mt-2">
                    {lead.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                <a
                  href={lead.googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 hover:bg-white border border-white text-xs font-bold text-[#0A1F3C] shadow-2xs"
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
                    className={`px-3.5 py-2 rounded-full border text-xs font-bold cursor-pointer ${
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
