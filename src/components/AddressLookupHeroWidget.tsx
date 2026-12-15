"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { callbackSchema, checkCoverage } from "@/data/demoLeads";
import { useLeadContext } from "@/components/LeadContext";

const field =
  "block w-full min-w-0 rounded-xl bg-white text-slate-900 text-base sm:text-sm font-medium py-3 px-3.5 mt-2 placeholder:text-slate-500 focus:outline-2 focus:outline-orange-400";
const action =
  "w-full flex items-center justify-center gap-2 rounded-full py-3 px-4 bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] font-bold text-sm text-white shadow-md cursor-pointer";

export function AddressLookupHeroWidget() {
  const { requestVersion } = useLeadContext();
  return <CoveragePanel key={requestVersion} />;
}

function CoveragePanel() {
  const {
    address,
    editAddress,
    coverageLead,
    saveCoverage,
    resetRequest,
    jumpToFunnel,
    sessionOnlyInMemory,
  } = useLeadContext();
  const [error, setError] = useState("");
  const [correction, setCorrection] = useState<string | null>(null);

  function check(event: FormEvent) {
    event.preventDefault();
    const record = checkCoverage(correction ?? address);
    if (!record) {
      setError(
        "Include a street number and name, city, TX and ZIP. Add a comma before the city.",
      );
      return;
    }
    // Corrections before a callback belong to the same inquiry, even after assignment.
    if (coverageLead && correction !== null) {
      saveCoverage({
        ...record,
        id: coverageLead.id,
        confirmationId: coverageLead.confirmationId,
        createdAt: coverageLead.createdAt,
        assignedRepresentative: coverageLead.assignedRepresentative,
        status: coverageLead.status,
      });
    } else {
      saveCoverage(record);
    }
    setCorrection(null);
    setError("");
  }

  function requestCall(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!coverageLead) return;
    const form = new FormData(event.currentTarget);
    const result = callbackSchema.safeParse({
      name: form.get("name"),
      phone: form.get("phone"),
    });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    saveCoverage({
      ...coverageLead,
      ...result.data,
      preferredContactMethod: "Phone",
      callbackRequested: true,
    });
    setError("");
  }

  const message = error && (
    <p role="alert" className="text-sm text-orange-200">
      {error}
    </p>
  );
  return (
    <div className="glass-pane-dark rounded-3xl p-5 sm:p-6 text-white relative space-y-4">
      {!coverageLead || correction !== null ? (
        <form onSubmit={check} autoComplete="off" className="space-y-4">
          <h2 className="font-display text-3xl font-bold uppercase">
            Do we serve your area?
          </h2>
          <label
            htmlFor="hero-address-input"
            className="block text-sm font-semibold text-slate-100"
          >
            Property address
            <span className="relative block">
              <MapPin
                className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#EA580C]"
                aria-hidden
              />
              <input
                id="hero-address-input"
                className={field + " pl-10"}
                maxLength={180}
                value={correction ?? address}
                placeholder="Street, city, TX and ZIP"
                onChange={(e) => {
                  if (correction !== null && coverageLead)
                    setCorrection(e.target.value);
                  else editAddress(e.target.value);
                  setError("");
                }}
              />
            </span>
          </label>
          {message}
          <button type="submit" className={action}>
            Check coverage <ArrowRight size={17} />
          </button>
          <p className="text-xs text-slate-200">
            Demo only. Use a fictional address. Checking saves it in this tab’s
            lead inbox.
          </p>
        </form>
      ) : (
        <>
          <div aria-live="polite" className="space-y-2">
            <p className="text-sm font-bold text-orange-200 flex items-center gap-2">
              {coverageLead.branchId ? (
                <CheckCircle2 size={18} />
              ) : (
                <MapPin size={18} />
              )}
              {coverageLead.branchId
                ? "Your city is in our service area"
                : "We’ll need to confirm coverage"}
            </p>
            <p className="text-sm wrap-anywhere">{coverageLead.address}</p>
            {coverageLead.branchId && (
              <p className="text-xs text-slate-200">
                {coverageLead.branchName} • Based on the demo service area list
              </p>
            )}
          </div>
          <div className="glass-divider-h-dark" />
          {coverageLead.phone ? (
            <div role="status" className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase">
                Callback request saved
              </h2>
              <p className="text-sm">
                The demo inbox now shows {coverageLead.name} and{" "}
                {coverageLead.phone}. No call or visit is scheduled.
              </p>
              <Link href="/admin" className={action}>
                View in Lead Command Center <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <form
              key={coverageLead.id}
              onSubmit={requestCall}
              autoComplete="off"
              className="space-y-3"
            >
              <h2 className="font-display text-2xl font-bold uppercase">
                Want a call from the crew?
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="min-w-0 text-sm font-semibold">
                  Name
                  <input
                    className={field}
                    name="name"
                    maxLength={80}
                    placeholder="Casey Sample"
                  />
                </label>
                <label className="min-w-0 text-sm font-semibold">
                  Phone number
                  <input
                    className={field}
                    type="tel"
                    name="phone"
                    maxLength={25}
                    placeholder="210-555-0199"
                  />
                </label>
              </div>
              {message}
              <button type="submit" className={action}>
                <Phone size={16} />
                Request a callback
              </button>
              <p className="text-xs text-slate-200">
                Address saved. Use fictional details for this demo. No calls
                will be made.
              </p>
            </form>
          )}
          <div className="flex items-center justify-between gap-3 text-xs font-bold">
            <button
              type="button"
              className="cursor-pointer underline underline-offset-4 text-slate-200"
              onClick={() => {
                setError("");
                if (coverageLead.phone) resetRequest();
                else setCorrection(address);
              }}
            >
              {coverageLead.phone ? "Check another address" : "Edit address"}
            </button>
            <button
              type="button"
              onClick={() => jumpToFunnel({ service: "roofing" })}
              className="inline-flex items-center gap-1 cursor-pointer text-orange-200 hover:text-white"
            >
              Request an inspection <ArrowRight size={15} />
            </button>
          </div>
        </>
      )}
      {sessionOnlyInMemory && (
        <p role="alert" className="text-xs">
          Storage is blocked. Reloading clears the demo.
        </p>
      )}
    </div>
  );
}
