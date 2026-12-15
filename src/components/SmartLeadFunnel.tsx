"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CloudHail,
  Info,
  MessagesSquare,
  ScanLine,
} from "lucide-react";
import {
  SERVICES,
  chicagoDate,
  matchNearestBranch,
  type BranchId,
  type ServiceSlug,
} from "@/data/roofChiefs";
import {
  lookupAddresses,
  DEMO_ADDRESSES,
  parseTexasAddress,
  serviceAreaFor,
} from "@/data/demoAddresses";
import {
  CONTACT,
  EXPERIENCES,
  FINDINGS,
  INFORMATION,
  NOTIFICATIONS,
  PRESENCE,
  VISITS,
  WINDOWS,
  createLead,
  requestSchema,
  requiredContacts,
  visitSchema,
  type LeadRecord,
} from "@/data/demoLeads";
import { useLeadContext } from "@/components/LeadContext";

const field =
  "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-white/90 px-3 py-3 text-base sm:text-sm font-medium text-slate-900 shadow-2xs focus:outline-2 focus:outline-orange-600";
const label = "block min-w-0 text-sm font-bold text-[#0A1F3C]";
const primary =
  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-sm font-bold shadow-md cursor-pointer";
const descriptions = [
  "Meet a roofing specialist to discuss your concerns and options.",
  "Get your report by email or text. No phone call or meeting required.",
  "Review your report first. Decide later if you’d like a consultation.",
  "Ask a question without sharing a property address or scheduling a visit.",
];
const icons = [MessagesSquare, ScanLine, ClipboardList, Info];

function Choice<T extends string>({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <label className={label}>
      {title}
      <select
        className={field}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

type FunnelProps = { defaultService?: ServiceSlug; defaultBranchId?: BranchId };

export function SmartLeadFunnel(props: FunnelProps) {
  const { requestVersion } = useLeadContext();
  return <RequestForm key={requestVersion} {...props} />;
}

function RequestForm({ defaultService, defaultBranchId }: FunnelProps) {
  const {
    selectedProperty,
    coverageLead,
    setSelectedProperty,
    address,
    editAddress,
    selectedService,
    setSelectedService,
    financingInterest,
    setFinancingInterest,
    estimatedLoanAmount,
    resetRequest,
    saveLead,
    finishRequest,
    sessionOnlyInMemory,
  } = useLeadContext();
  // Keep the choice when the address is edited, even if it detaches from the coverage record.
  const [noCalls] = useState(coverageLead?.noCalls === true);
  const [step, setStep] = useState(noCalls ? 2 : 1);
  const [experience, setExperience] = useState<
    LeadRecord["inspectionExperience"] | null
  >(noCalls ? VISITS[1] : null);
  const [serviceOverride, setServiceOverride] = useState<ServiceSlug | null>(
    null,
  );
  const [propertyType, setPropertyType] = useState<
    "Residential" | "Commercial"
  >("Residential");
  const [insuranceClaim, setInsuranceClaim] = useState(false);
  const [preferredDate, setPreferredDate] = useState(() =>
    noCalls ? chicagoDate(1) : "",
  );
  const [preferredWindow, setPreferredWindow] = useState<string>(WINDOWS[0]);
  const [presence, setPresence] = useState<string>("Unsure");
  const [notification, setNotification] = useState<string>("None");
  const [authorizedAddress, authorize] = useState("");
  const [instructions, setInstructions] = useState("");
  const [findings, setFindings] = useState<string>("Email");
  const [estimate, setEstimate] = useState(false);
  const [contact, setContact] = useState<string>(
    coverageLead?.preferredContactMethod ?? "Email",
  );
  const [followUp, setFollowUp] = useState(false);
  const [name, setName] = useState(coverageLead?.name ?? "");
  const [phone, setPhone] = useState(coverageLead?.phone ?? "");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<LeadRecord | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Keep floating controls clear of the form on narrow screens.
  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-request-visible", entry.isIntersecting);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeAttribute("data-request-visible");
    };
  }, []);

  const info = experience === INFORMATION;
  const service = serviceOverride ?? defaultService ?? selectedService;
  const suggestions = selectedProperty ? [] : lookupAddresses(address);
  const property = parseTexasAddress(address);
  const branchId =
    selectedProperty?.branchId ??
    (property ? serviceAreaFor(property.city)?.id : undefined) ??
    (property
      ? matchNearestBranch(null, null, property.city, property.zip).id
      : (defaultBranchId ?? "san-antonio"));
  const needs = requiredContacts(
    contact,
    info ? undefined : notification,
    info ? undefined : findings,
  );
  const visit = {
    address,
    propertyType,
    preferredDate,
    preferredWindow,
    insuranceClaim,
    financingInterest,
    addressVerificationStatus: selectedProperty ? "Verified" : "Manual",
    homeownerPresence: presence,
    arrivalNotification: notification,
    propertyAccessAuthorized: !!address && address === authorizedAddress,
    accessInstructions: instructions,
    findingsDeliveryMethod: findings,
    estimateRequested: estimate,
  };

  function go(next: number, message = "") {
    setStep(next);
    setError(message);
    requestAnimationFrame(() => {
      const target = message
        ? panel.current?.querySelector<HTMLElement>('[role="alert"]')
        : panel.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({
        block: message ? "center" : "start",
        behavior: "instant",
      });
    });
  }

  function advance(event: React.FormEvent) {
    event.preventDefault();
    if (!experience) return go(1, "Choose how you’d like to work with us.");
    if (!info && !property) {
      return go(
        1,
        "Enter a street number and name, city, TX and ZIP. Try a comma before the city.",
      );
    }
    if (!info && step === 1) {
      if (!preferredDate) setPreferredDate(chicagoDate(1));
      return go(2);
    }
    if (!info) {
      const result = visitSchema.safeParse(visit);
      if (!result.success) return go(2, result.error.issues[0].message);
    }
    const result = requestSchema.safeParse({
      demoMode: true,
      service,
      inspectionExperience: experience,
      preferredContactMethod: contact,
      noCalls,
      salesFollowUpPreference: followUp ? "Yes" : "No",
      email: needs.email ? email : "",
      phone: needs.phone ? phone : "",
      notes: [
        notes.trim(),
        !info && financingInterest
          ? `Financing estimate $${estimatedLoanAmount.toLocaleString("en-US")}.`
          : "",
      ]
        .filter(Boolean)
        .join(" "),
      ...(info ? { branchId: defaultBranchId } : { ...visit, branchId, name }),
    });
    if (!result.success) return go(step, result.error.issues[0].message);
    const lead = createLead(result.data, coverageLead);
    saveLead(lead);
    setSubmitted(lead);
    finishRequest();
    go(1);
  }

  const steps = info ? [1] : [1, 2];
  return (
    <div
      id="inspection-request-panel"
      ref={panel}
      tabIndex={-1}
      className="scroll-mt-24 outline-none"
    >
      {submitted ? (
        <div className="glass-pane rounded-3xl p-6 sm:p-10 space-y-4 text-[#0A1F3C] wrap-anywhere">
          <p className="flex items-center gap-2 text-sm font-bold text-emerald-700">
            <CheckCircle2 /> Demo request saved in this tab
          </p>
          <h3 className="font-display text-3xl font-extrabold uppercase">
            {submitted.inspectionExperience}
          </h3>
          <p className="text-sm">
            {submitted.confirmationId} • {submitted.serviceLabel} •{" "}
            {submitted.preferredContactMethod} preferred
            {submitted.noCalls && " • No phone calls"}
          </p>
          {!info && (
            <div className="rounded-xl bg-white/75 p-4 text-sm space-y-1">
              <p className="font-bold">{submitted.address}</p>
              <p>
                Requested for {submitted.preferredDate} •{" "}
                {submitted.preferredWindow} CT
              </p>
              <p>
                No appointment has been confirmed. Availability is simulated.
              </p>
            </div>
          )}
          <p className="text-sm">No messages or calendar events were sent.</p>
          {sessionOnlyInMemory && (
            <p>Storage is blocked. Keep this page open and avoid reloading.</p>
          )}
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/admin" onClick={resetRequest} className={primary}>
              View in Lead Command Center <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="text-sm font-bold underline cursor-pointer"
              onClick={resetRequest}
            >
              Start another request
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={advance}
          noValidate
          autoComplete="off"
          className="glass-pane rounded-3xl overflow-hidden"
        >
          <div className="ambient-dark text-white px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                Homeowner Experience • Demo
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase mt-1">
                Roofing on Your Terms
              </h2>
              <p className="mt-1 text-sm text-slate-200">
                Your home. Your schedule. Your choice.
              </p>
            </div>
            <ol
              className="flex items-center gap-2 shrink-0"
              aria-label="Request progress"
            >
              {steps.map((num, i) => (
                <li
                  key={num}
                  aria-current={step === num ? "step" : undefined}
                  className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center border ${
                    step === num
                      ? "bg-[#EA580C] border-orange-300"
                      : step > num
                        ? "bg-emerald-600 border-emerald-300"
                        : "bg-white/10 border-white/20 text-slate-300"
                  }`}
                >
                  {step > num ? "✓" : i + 1}
                </li>
              ))}
            </ol>
          </div>

          <div className="p-5 sm:p-8 space-y-5">
            <p className="text-xs text-slate-600">
              Use fictional details only. Requests stay in this browser tab. No
              visits or messages will be arranged.
            </p>
            {step === 1 && (
              <>
                <fieldset>
                  <legend className={label}>
                    How would you like to work with us?
                  </legend>
                  <div className="grid sm:grid-cols-2 gap-3 mt-3">
                    {EXPERIENCES.map((item, i) => {
                      const Icon = icons[i];
                      return (
                        <label
                          key={item}
                          className="flex gap-3 rounded-2xl p-4 border-2 border-transparent bg-white/70 hover:bg-white cursor-pointer has-checked:border-orange-600 has-checked:bg-orange-50/70 focus-within:ring-2 focus-within:ring-slate-800"
                        >
                          <Icon
                            aria-hidden
                            className="text-[#EA580C] shrink-0"
                            size={22}
                          />
                          <span className="flex-1">
                            <span className="block font-bold text-[#0A1F3C] text-sm sm:text-base">
                              {item}
                            </span>
                            <span className="block mt-1 text-xs sm:text-sm text-slate-600">
                              {descriptions[i]}
                            </span>
                          </span>
                          <input
                            type="radio"
                            name="experience"
                            className="size-4 mt-1 shrink-0 accent-orange-600"
                            checked={experience === item}
                            onChange={() => {
                              if (experience !== item) {
                                setFollowUp(false);
                                authorize("");
                              }
                              setExperience(item);
                              setError("");
                            }}
                          />
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                {!info && (
                  <div>
                    <label className={label} htmlFor="funnel-address">
                      Where should we inspect?
                    </label>
                    <input
                      id="funnel-address"
                      className={field}
                      value={address}
                      maxLength={180}
                      aria-describedby="address-help"
                      placeholder="101 Sample Oak Lane, San Antonio, TX 78251"
                      onChange={(e) => {
                        editAddress(e.target.value);
                        authorize("");
                        setError("");
                      }}
                    />
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="block w-full rounded-lg text-left text-sm font-bold bg-white hover:bg-orange-50 p-3 cursor-pointer"
                        onClick={() => {
                          setSelectedProperty(item);
                          authorize("");
                          setError("");
                        }}
                      >
                        Sample • {item.formattedAddress}
                      </button>
                    ))}
                    <div className="flex flex-wrap gap-2 justify-between items-center mt-2">
                      <p
                        id="address-help"
                        className="text-xs font-medium text-slate-600"
                        aria-live="polite"
                      >
                        {selectedProperty
                          ? "Verified against demo properties"
                          : property
                            ? coverageLead?.mapSuggested
                              ? "Map suggestion • Confirm your inspection address."
                              : "Manual entry • The contractor will see this exact address in the demo."
                            : "Enter the street, unit if needed, city, TX and ZIP. No suggestion required."}
                      </p>
                      {!address && (
                        <button
                          type="button"
                          className="text-xs font-bold text-orange-800 underline cursor-pointer"
                          onClick={() => {
                            setSelectedProperty(
                              DEMO_ADDRESSES.find(
                                (item) => item.branchId === branchId,
                              ) ?? DEMO_ADDRESSES[0],
                            );
                            setError("");
                          }}
                        >
                          Use a sample address
                        </button>
                      )}
                    </div>
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <p className={label + " mb-2"}>Service</p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
                      {SERVICES.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          aria-pressed={service === item.slug}
                          onClick={() => {
                            setServiceOverride(item.slug);
                            setSelectedService(item.slug);
                          }}
                          className="rounded-xl px-2 py-3 border border-slate-200 bg-white text-sm font-bold text-[#0A1F3C] cursor-pointer aria-pressed:border-orange-600 aria-pressed:bg-orange-50 aria-pressed:text-orange-900"
                        >
                          {item.shortName}
                        </button>
                      ))}
                    </div>
                  </div>
                  {!info && (
                    <div className="grid sm:grid-cols-2 gap-3 items-end">
                      <Choice
                        title="Property type"
                        options={["Residential", "Commercial"] as const}
                        value={propertyType}
                        onChange={setPropertyType}
                      />
                      <label className="flex items-center gap-2 py-3 text-sm font-semibold text-[#0A1F3C] cursor-pointer">
                        <input
                          type="checkbox"
                          className="size-4 shrink-0 accent-orange-600"
                          checked={insuranceClaim}
                          onChange={(e) => setInsuranceClaim(e.target.checked)}
                        />
                        <CloudHail
                          size={18}
                          className="text-[#EA580C] shrink-0"
                        />
                        Storm damage
                      </label>
                    </div>
                  )}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center justify-between gap-3 rounded-xl bg-white/80 p-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-[#0A1F3C]">
                      {experience}
                    </h3>
                    {noCalls && (
                      <p className="text-sm font-semibold text-emerald-800">
                        No phone calls • {propertyType}{" "}
                        {
                          SERVICES.find((item) => item.slug === service)
                            ?.shortName
                        }
                      </p>
                    )}
                    <p className="text-sm text-slate-700 wrap-anywhere">
                      <strong>Inspection address</strong> • {address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="font-bold text-sm text-orange-800 cursor-pointer underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="text-sm font-semibold text-orange-800">
                  Simulated availability in Central Time. Your preferred time is
                  a request and requires confirmation.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className={label}>
                    Preferred inspection date
                    <input
                      type="date"
                      id="funnel-date"
                      className={field}
                      min={chicagoDate(1)}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </label>
                  <Choice
                    title="Arrival window"
                    options={WINDOWS}
                    value={preferredWindow}
                    onChange={setPreferredWindow}
                  />
                  <Choice
                    title="Do you expect to be home?"
                    options={PRESENCE}
                    value={presence}
                    onChange={setPresence}
                  />
                  <Choice
                    title="Arrival notification"
                    options={
                      noCalls
                        ? NOTIFICATIONS.filter((option) => option !== "Phone")
                        : NOTIFICATIONS
                    }
                    value={notification}
                    onChange={setNotification}
                  />
                </div>
                <label className={label}>
                  Access instructions (optional)
                  <input
                    className={field}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    maxLength={300}
                    placeholder="For example, use the side path. Omit gate codes."
                  />
                </label>
                <label className="flex gap-3 text-sm text-[#0A1F3C] font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-orange-600"
                    checked={visit.propertyAccessAuthorized}
                    onChange={(e) => authorize(e.target.checked ? address : "")}
                  />
                  I authorize exterior access for the requested inspection. Safe
                  access is required even if I’m away or skip the meeting.
                </label>
              </>
            )}

            {(step === 2 || info) && (
              <>
                <div className="glass-divider-h" />
                <div className="grid sm:grid-cols-2 gap-5">
                  <Choice
                    title="Preferred contact method"
                    options={noCalls ? FINDINGS : CONTACT}
                    value={contact}
                    onChange={(method) => {
                      setContact(method);
                      if (noCalls && !info && findings === contact)
                        setFindings(method);
                    }}
                  />
                  {!info && (
                    <Choice
                      title="Receive findings by"
                      options={FINDINGS}
                      value={findings}
                      onChange={setFindings}
                    />
                  )}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {!info && (
                    <label className={label}>
                      Name
                      <input
                        id="lead-name"
                        className={field}
                        value={name}
                        maxLength={80}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Casey Sample"
                      />
                    </label>
                  )}
                  {needs.email && (
                    <label className={label}>
                      Email address
                      <input
                        id="lead-email"
                        type="email"
                        className={field}
                        value={email}
                        maxLength={254}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="casey@example.com"
                      />
                    </label>
                  )}
                  {needs.phone && (
                    <label className={label}>
                      {noCalls
                        ? "Mobile number for texts only"
                        : "Phone number"}
                      <input
                        id="lead-phone"
                        type="tel"
                        className={field}
                        value={phone}
                        maxLength={25}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(210) 555-0199"
                      />
                    </label>
                  )}
                </div>
                <button
                  type="button"
                  className="text-xs font-bold text-orange-800 underline cursor-pointer"
                  onClick={() => {
                    setName("Casey Sample");
                    setPhone("(210) 555-0199");
                    setEmail("casey@example.com");
                  }}
                >
                  Use sample contact details
                </button>
                <label className={label}>
                  {info ? "What would you like to know?" : "Project notes"}{" "}
                  (optional)
                  <textarea
                    className={field}
                    value={notes}
                    rows={2}
                    maxLength={800}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </label>
                <div className="space-y-3 text-sm text-[#0A1F3C] font-semibold">
                  {!info && (
                    <>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="size-5 shrink-0 accent-orange-600"
                          checked={estimate}
                          onChange={(e) => setEstimate(e.target.checked)}
                        />
                        Include a written estimate with my findings
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="size-5 shrink-0 accent-orange-600"
                          checked={financingInterest}
                          onChange={(e) =>
                            setFinancingInterest(e.target.checked)
                          }
                        />
                        Include monthly financing options
                      </label>
                    </>
                  )}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-orange-600"
                      checked={followUp}
                      onChange={(e) => setFollowUp(e.target.checked)}
                    />
                    I’d like sales follow-up
                    {noCalls ? " by " + contact.toLowerCase() : ""} after my
                    request (optional)
                  </label>
                </div>
              </>
            )}
            {error && (
              <p
                role="alert"
                tabIndex={-1}
                className="rounded-xl p-3 text-sm font-semibold bg-red-50 text-red-800"
              >
                {error}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 py-3 cursor-pointer"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
              )}
              <button type="submit" className={primary + " ml-auto"}>
                {info
                  ? "Request information"
                  : step === 1
                    ? "Continue to visit details"
                    : "Request free inspection"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
