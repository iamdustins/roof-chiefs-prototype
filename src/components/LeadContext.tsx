"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import { useRouter } from "next/navigation";
import type { ServiceSlug } from "@/data/roofChiefs";

import type { AddressLookupResult } from "@/data/demoAddresses";
import {
  COVERAGE,
  recordSchema,
  sampleLeads,
  type LeadRecord,
} from "@/data/demoLeads";

const COVERAGE_KEY = "rc_active_coverage";
const SESSION_KEY = "rc_demo_v2";
type SelectedProperty = AddressLookupResult;

function restoreDemo() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "null");
    const records = recordSchema.array().safeParse(stored);
    if (records.success) return records.data;
  } catch {
    // Browsers that block storage can still use the shared in-memory copy.
  }
  return sampleLeads();
}

interface LeadContextValue {
  leads: LeadRecord[];
  coverageLead: LeadRecord | undefined;
  saveCoverage: (record: LeadRecord) => void;
  saveLead: (record: LeadRecord) => void;
  sessionOnlyInMemory: boolean;
  requestVersion: number;
  resetRequest: () => void;
  finishRequest: () => void;
  address: string;
  editAddress: (text: string) => void;
  selectedProperty: SelectedProperty | null;
  setSelectedProperty: (prop: SelectedProperty | null) => void;
  selectedService: ServiceSlug;
  setSelectedService: (service: ServiceSlug) => void;
  financingInterest: boolean;
  setFinancingInterest: (val: boolean) => void;
  estimatedLoanAmount: number;
  setEstimatedLoanAmount: (val: number) => void;
  aiDrawerOpen: boolean;
  setAiDrawerOpen: (open: boolean) => void;
  jumpToFunnel: (opts?: {
    service?: ServiceSlug;
    financingInterest?: boolean;
  }) => void;
}

const LeadContext = createContext<LeadContextValue | undefined>(undefined);

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [coverageId, setCoverageId] = useState<string | null>(null);
  const coverageLead = leads.find(
    (lead) => lead.id === coverageId && lead.inspectionExperience === COVERAGE,
  );
  const [sessionOnlyInMemory, setSessionOnlyInMemory] = useState(false);
  const [requestVersion, setRequestVersion] = useState(0);
  const [requestFinished, setRequestFinished] = useState(false);
  const [address, setAddress] = useState("");
  const [selectedProperty, selectProperty] = useState<SelectedProperty | null>(
    null,
  );
  const [selectedService, setSelectedService] =
    useState<ServiceSlug>("roofing");
  const [financingInterest, setFinancingInterest] = useState(false);
  const [estimatedLoanAmount, setEstimatedLoanAmount] = useState(14500);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const records = restoreDemo();
      setLeads(records);
      try {
        const id = sessionStorage.getItem(COVERAGE_KEY);
        const active = records.find(
          (r) => r.id === id && r.inspectionExperience === COVERAGE,
        );
        if (active?.address) {
          setAddress(active.address);
          setCoverageId(active.id);
          setRequestVersion((v) => v + 1);
        }
      } catch {
        setSessionOnlyInMemory(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function saveLead(record: LeadRecord) {
    const next = leads.some((l) => l.id === record.id)
      ? leads.map((l) => (l.id === record.id ? record : l))
      : [record, ...leads];
    setLeads(next);
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } catch {
      setSessionOnlyInMemory(true);
    }
  }

  function trackCoverage(id: string | null) {
    setCoverageId(id);
    try {
      if (id) sessionStorage.setItem(COVERAGE_KEY, id);
      else sessionStorage.removeItem(COVERAGE_KEY);
    } catch {
      setSessionOnlyInMemory(true);
    }
  }

  function saveCoverage(record: LeadRecord) {
    saveLead(record);
    trackCoverage(record.id);
    setAddress(record.address ?? "");
    selectProperty(null);
    setRequestFinished(false);
    setRequestVersion((v) => v + 1);
  }

  function editAddress(text: string) {
    if (coverageId) trackCoverage(null);
    setAddress(text);
    selectProperty(null);
  }

  function setSelectedProperty(property: SelectedProperty | null) {
    if (coverageId) trackCoverage(null);
    setAddress(property?.formattedAddress ?? "");
    selectProperty(property);
  }

  function clearCustomer() {
    setSelectedProperty(null);
    setSelectedService("roofing");
    setFinancingInterest(false);
    setEstimatedLoanAmount(14500);
  }

  function finishRequest() {
    clearCustomer();
    setRequestFinished(true);
  }

  function resetRequest() {
    clearCustomer();
    setRequestFinished(false);
    setRequestVersion((v) => v + 1);
  }

  const jumpToFunnel = useCallback(
    (opts?: { service?: ServiceSlug; financingInterest?: boolean }) => {
      if (requestFinished) {
        setRequestVersion((v) => v + 1);
        setRequestFinished(false);
      }
      if (opts?.service) setSelectedService(opts.service);
      if (typeof opts?.financingInterest === "boolean") {
        setFinancingInterest(opts.financingInterest);
      }
      setAiDrawerOpen(false);
      if (typeof window !== "undefined") {
        const el = document.getElementById("free-inspection");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          router.push("/#free-inspection");
        }
      }
    },
    [router, requestFinished],
  );

  return (
    <LeadContext.Provider
      value={{
        leads,
        coverageLead,
        saveCoverage,
        saveLead,
        sessionOnlyInMemory,
        requestVersion,
        resetRequest,
        finishRequest,
        address,
        editAddress,
        selectedProperty,
        setSelectedProperty,
        selectedService,
        setSelectedService,
        financingInterest,
        setFinancingInterest,
        estimatedLoanAmount,
        setEstimatedLoanAmount,
        aiDrawerOpen,
        setAiDrawerOpen,
        jumpToFunnel,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeadContext() {
  const ctx = useContext(LeadContext);
  if (!ctx) {
    throw new Error("useLeadContext must be used inside LeadProvider");
  }
  return ctx;
}
