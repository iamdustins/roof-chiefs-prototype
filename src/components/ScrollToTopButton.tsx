"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLeadContext } from "@/components/LeadContext";

export function ScrollToTopButton() {
  const { aiDrawerOpen } = useLeadContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > 400);
    };

    const initTimer = setTimeout(updateVisibility, 0);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  if (!visible || aiDrawerOpen) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="floating-tool fixed bottom-20 right-5 z-40 w-11 h-11 rounded-full glass-pane flex items-center justify-center text-[#0A1F3C] hover:text-[#EA580C] hover:-translate-y-0.5 transition-all cursor-pointer shadow-[0_14px_30px_-10px_rgba(10,31,60,0.35)]"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
