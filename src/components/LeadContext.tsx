"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { BranchId, ServiceSlug } from "@/data/roofChiefs";

export interface SelectedProperty {
  formattedAddress: string;
  branchId: BranchId;
  branchName: string;
  branchPhone: string;
  stormZoneNote: string;
  lat?: number;
  lon?: number;
}

interface LeadContextValue {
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
  const [selectedProperty, setSelectedProperty] =
    useState<SelectedProperty | null>(null);
  const [selectedService, setSelectedService] =
    useState<ServiceSlug>("roofing");
  const [financingInterest, setFinancingInterest] = useState(false);
  const [estimatedLoanAmount, setEstimatedLoanAmount] = useState(14500);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  const jumpToFunnel = useCallback(
    (opts?: { service?: ServiceSlug; financingInterest?: boolean }) => {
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
    [router]
  );

  return (
    <LeadContext.Provider
      value={{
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
