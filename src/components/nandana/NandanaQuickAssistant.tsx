"use client";

import React, { useEffect, useState } from "react";
import { Calendar, FileText, LayoutGrid, MessageCircle, X } from "lucide-react";

type AssistantPath = "Download Brochure & Pricing" | "View Floor Plans" | "Book a Weekend Site Visit";

export function NandanaQuickAssistant() {
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState<AssistantPath | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hiddenNearBooking, setHiddenNearBooking] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById("preview-booking"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        setHiddenNearBooking(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.05 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  if (hiddenNearBooking && !open) return null;

  async function submitQuick(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || digits.length < 10) return;

    await fetch("/api/leads/nandana", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project: "NANDANA",
        project_code: "ONR-NWV",
        name: name.trim(),
        phone: digits,
        interest: activePath || "Download Brochure & Pricing",
      }),
    }).catch(() => {});

    setSubmitted(true);
    const waText = encodeURIComponent(
      `Hi One Nine Rezo team, I'm ${name.trim()}. I selected "${activePath}" on Nandana.`
    );
    window.open(`https://wa.me/919581919198?text=${waText}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="fixed bottom-16 right-4 z-50 md:bottom-5 md:right-5">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#0B71A2] bg-[#0B71A2] px-4 py-2.5 text-xs font-medium text-white shadow-md transition-colors hover:bg-[#12709D]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Nandana Quick Guide</span>
        </button>
      ) : (
        <div className="w-[320px] overflow-hidden rounded-xl border border-[#E6D9D0] bg-white shadow-xl sm:w-[360px]">
          <div className="flex items-center justify-between border-b border-[#E6E8EB] bg-[#20272B] px-4 py-3 text-white">
            <div>
              <p className="font-[family-name:var(--font-exo2)] text-sm font-semibold">
                Nandana Quick Assistant
              </p>
              <p className="text-[11px] text-white/75">Instant WhatsApp &amp; floor plan guide</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded p-1 text-white/75 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            {!activePath ? (
              <div className="space-y-2">
                {(
                  [
                    ["Download Brochure & Pricing", FileText],
                    ["View Floor Plans", LayoutGrid],
                    ["Book a Weekend Site Visit", Calendar],
                  ] as const
                ).map(([label, Icon]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (label === "View Floor Plans") {
                        setOpen(false);
                        document.getElementById("villa-models")?.scrollIntoView({ behavior: "smooth" });
                        return;
                      }
                      setActivePath(label);
                      setSubmitted(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg border border-[#E6E8EB] bg-[#F6F7F9] px-3.5 py-2.5 text-left text-xs font-medium text-[#20272B] transition-colors hover:border-[#0B71A2] hover:bg-[#EEF4F9]"
                  >
                    <Icon className="h-4 w-4 text-[#0B71A2]" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            ) : submitted ? (
              <div className="space-y-3 text-center text-xs text-[#20272B]">
                <p className="font-medium text-[#1B7A58]">
                  Request received! Opening WhatsApp with your details.
                </p>
                <button
                  type="button"
                  onClick={() => setActivePath(null)}
                  className="text-[#0B71A2] underline"
                >
                  Back to options
                </button>
              </div>
            ) : (
              <form onSubmit={submitQuick} className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-medium text-[#0B71A2]">
                  <span>{activePath}</span>
                  <button
                    type="button"
                    onClick={() => setActivePath(null)}
                    className="text-[11px] text-[#4B5866] hover:underline"
                  >
                    Change
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#E6E8EB] px-3 py-2 text-xs text-[#20272B]"
                />
                <input
                  type="tel"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="10-digit WhatsApp number"
                  className="w-full rounded-lg border border-[#E6E8EB] px-3 py-2 text-xs tabular-nums text-[#20272B]"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0B71A2] py-2 text-xs font-medium text-white hover:bg-[#12709D]"
                >
                  Continue on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
