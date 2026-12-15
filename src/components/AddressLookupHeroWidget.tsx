"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { PropertyAddressSearch } from "./PropertyAddressSearch";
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
  const [showCallback, setShowCallback] = useState(false);
  const [error, setError] = useState("");
  const [correction, setCorrection] = useState<string | null>(null);

  function check(value: string, fromMap: boolean) {
    const record = checkCoverage(value, fromMap);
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
        noCalls: coverageLead.noCalls,
      });
    } else {
      saveCoverage(record);
    }
    requestAnimationFrame(() =>
      document
        .getElementById("coverage-result")
        ?.focus({ preventScroll: true }),
    );
    setCorrection(null);
    setError("");
  }

  function inspectWithoutCall() {
    if (!coverageLead) return;
    if (!coverageLead.noCalls) {
      saveCoverage({
        ...coverageLead,
        noCalls: true,
        callbackRequested: false,
      });
    }
    setShowCallback(false);
    setError("");
    requestAnimationFrame(() => {
      jumpToFunnel({ service: "roofing" });
      document
        .getElementById("inspection-request-panel")
        ?.focus({ preventScroll: true });
    });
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
      noCalls: false,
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
        <PropertyAddressSearch
          value={correction ?? address}
          onSave={check}
          error={error}
          onChange={(value) => {
            if (correction !== null && coverageLead) setCorrection(value);
            else editAddress(value);
            setError("");
          }}
        />
      ) : (
        <>
          <div
            id="coverage-result"
            tabIndex={-1}
            aria-live="polite"
            className="space-y-2 outline-none"
          >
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
          {coverageLead.callbackRequested ? (
            <div role="status" className="space-y-2">
              <h2 className="font-display text-2xl font-bold uppercase">
                Callback request saved
              </h2>
              <p className="text-sm">
                The demo inbox now shows {coverageLead.name} and{" "}
                {coverageLead.phone}. No call or visit is scheduled.
              </p>
              <button
                type="button"
                className={action}
                onClick={() => jumpToFunnel({ service: "roofing" })}
              >
                Request an inspection <ArrowRight size={16} />
              </button>
              <Link
                href="/admin"
                className="inline-flex gap-1 text-sm font-bold underline"
              >
                View in Lead Command Center <ArrowRight size={16} />
              </Link>
            </div>
          ) : showCallback ? (
            <form
              key={coverageLead.id}
              onSubmit={requestCall}
              autoComplete="off"
              className="space-y-3"
            >
              <h2 className="font-display text-2xl font-bold uppercase">
                Where can we reach you?
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="min-w-0 text-sm font-semibold">
                  Name
                  <input
                    className={field}
                    id="hero-contact-name"
                    autoFocus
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
              <button
                type="button"
                className="w-full cursor-pointer text-sm font-bold text-orange-200 underline underline-offset-4"
                onClick={inspectWithoutCall}
              >
                Prefer an inspection without a call?
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold uppercase">
                  What works for you?
                </h2>
                <p className="text-sm leading-relaxed text-slate-100">
                  Get a free inspection and a report by email or text. No phone
                  call or meeting required.
                </p>
              </div>
              <button
                type="button"
                className={action}
                onClick={inspectWithoutCall}
              >
                Inspection without a call
                <ArrowRight size={16} aria-hidden />
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 rounded-full py-3 px-4 border border-white/35 hover:bg-white/10 text-sm font-bold cursor-pointer"
                onClick={() => setShowCallback(true)}
              >
                <Phone size={15} aria-hidden /> I’d like a call
              </button>
              <p className="text-xs text-slate-200">
                Just checking coverage? You’re all set.
              </p>
            </div>
          )}
          <div className="flex items-center justify-between gap-3 text-xs font-bold">
            <button
              type="button"
              className="cursor-pointer underline underline-offset-4 text-slate-200"
              onClick={() => {
                setError("");
                setShowCallback(false);
                if (coverageLead.callbackRequested) resetRequest();
                else setCorrection(address);
              }}
            >
              {coverageLead.callbackRequested
                ? "Check another address"
                : "Edit address"}
            </button>
            {showCallback && (
              <button
                type="button"
                className="cursor-pointer text-orange-200 underline underline-offset-4"
                onClick={() => {
                  setShowCallback(false);
                  setError("");
                }}
              >
                Back to options
              </button>
            )}
            {coverageLead.callbackRequested && (
              <button
                type="button"
                className="cursor-pointer text-orange-200 underline underline-offset-4"
                onClick={() =>
                  saveCoverage({
                    ...coverageLead,
                    name: "",
                    phone: "",
                    preferredContactMethod: null,
                    callbackRequested: false,
                    noCalls: true,
                  })
                }
              >
                Cancel callback
              </button>
            )}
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
