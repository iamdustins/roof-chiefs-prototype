"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Loader2,
  MessageSquareText,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useLeadContext } from "@/components/LeadContext";

interface SuggestedAction {
  label: string;
  action: "scroll_funnel" | "goto_financing" | "call_branch";
  payload?: string;
}

interface DrawerMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "gemini" | "demo";
  suggestedActions?: SuggestedAction[];
}

const STARTER_PROMPTS = [
  "Did recent hail damage qualify for an insurance claim?",
  "Standing-seam metal vs Class 4 shingles in TX heat?",
  "Can I bundle a new roof + solar panels?",
  "How do monthly financing options work?",
];

export function ChiefAiDrawer() {
  const {
    aiDrawerOpen,
    setAiDrawerOpen,
    selectedProperty,
    selectedService,
    jumpToFunnel,
  } = useLeadContext();

  const [messages, setMessages] = useState<DrawerMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey there! I'm **Chief AI**, your Roof Chiefs Texas advisor. Ask me about hail inspections, insurance claims, metal vs. Class 4 shingles, roof + solar bundling, or financing!",
      suggestedActions: [
        { label: "Book Free Inspection", action: "scroll_funnel", payload: "roofing" },
        { label: "Payment Estimator", action: "goto_financing" },
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(1);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    const uId = `u-${msgCounterRef.current++}`;
    const userMsg: DrawerMessage = {
      id: uId,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/roof-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          context: {
            branchId: selectedProperty?.branchId ?? "san-antonio",
            address: selectedProperty?.formattedAddress,
            service: selectedService,
          },
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        mode?: "gemini" | "demo";
        suggestedActions?: SuggestedAction[];
      };

      const aId = `a-${msgCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aId,
          role: "assistant",
          content:
            data.reply ||
            "Happy to help! You can schedule a free inspection right on the page.",
          mode: data.mode,
          suggestedActions: data.suggestedActions,
        },
      ]);
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } catch {
      const errId = `err-${msgCounterRef.current++}`;
      setMessages((prev) => [
        ...prev,
        {
          id: errId,
          role: "assistant",
          content:
            "I hit a brief connection snag—feel free to call our San Antonio HQ directly at (210) 414-0128 or use the Free Inspection funnel!",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* Sleek Smoked-Glass Floating Pill */}
      {!aiDrawerOpen && (
        <button
          type="button"
          onClick={() => setAiDrawerOpen(true)}
          aria-label="Open Chief AI Roofing Advisor"
          className="fixed bottom-5 right-5 z-40 glass-pane-dark inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-white transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] flex items-center justify-center shadow-[0_0_16px_rgba(234,88,12,0.55)]">
            <Sparkles className="w-4 h-4 text-white" />
          </span>
          <span className="text-sm font-bold pr-1">Ask Chief AI</span>
        </button>
      )}

      {/* Translucent Frosted Slide-Over Chat Drawer */}
      {aiDrawerOpen && (
        <div
          role="dialog"
          aria-label="Chief AI Texas Exterior Advisor"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] h-[540px] max-h-[82vh] z-50 glass-pane rounded-3xl flex flex-col overflow-hidden"
        >
          {/* Smoked Glass Header */}
          <div className="ambient-dark text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold uppercase tracking-wide">
                    Chief AI Advisor
                  </span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Texas Roofing, Hail Claims, Solar &amp; Financing
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAiDrawerOpen(false)}
              aria-label="Close Chief AI Advisor"
              className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="glass-divider-h-dark" />

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-white/45">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white rounded-br-sm shadow-md"
                      : "bg-white/88 backdrop-blur-md text-slate-800 border border-white shadow-sm rounded-bl-sm"
                  }`}
                >
                  {msg.content.replace(/\*\*/g, "")}
                </div>

                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.suggestedActions.map((act) => {
                      if (act.action === "goto_financing") {
                        return (
                          <Link
                            key={act.label}
                            href="/financing"
                            onClick={() => setAiDrawerOpen(false)}
                            className="text-[11px] font-bold px-3 py-1 rounded-full bg-orange-50/90 text-[#C2410C] border border-orange-200 hover:bg-orange-100"
                          >
                            {act.label} →
                          </Link>
                        );
                      }
                      if (act.action === "call_branch" && act.payload) {
                        return (
                          <a
                            key={act.label}
                            href={act.payload}
                            className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/85 text-[#0A1F3C] border border-white shadow-2xs hover:bg-white"
                          >
                            {act.label}
                          </a>
                        );
                      }
                      return (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() =>
                            jumpToFunnel({
                              service: (act.payload as "roofing") ?? "roofing",
                            })
                          }
                          className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#0A1F3C] text-white hover:bg-[#13315C] cursor-pointer"
                        >
                          {act.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="flex items-center gap-2 text-xs text-slate-500 pl-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#EA580C]" />
                <span>Chief AI is checking Texas specs...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Starter Prompt Chips */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-white/65 border-t border-white flex gap-1.5 overflow-x-auto">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/85 hover:bg-orange-50 text-slate-700 hover:text-[#C2410C] border border-white shadow-2xs transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white/80 backdrop-blur-md border-t border-white flex items-center gap-2"
          >
            <MessageSquareText className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about hail, metal, solar, or financing..."
              className="flex-1 text-sm px-3.5 py-2 rounded-full border border-white bg-white/95 shadow-[inset_0_1px_4px_rgba(10,31,60,0.08)] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-full bg-gradient-to-b from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] disabled:opacity-50 text-white shadow-md cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
