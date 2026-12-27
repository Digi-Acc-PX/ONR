"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, X } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";
import { useNandanaContent } from "./content";

export function NandanaQuickAssistant() {
  const { quickGuideOpen, setQuickGuideOpen, toggleQuickGuide } = useNandanaExperience();
  const [activeAnswer, setActiveAnswer] = useState<string>("");
  const { help, contact } = useNandanaContent();
  const [hideFab, setHideFab] = useState(false);

  useEffect(() => {
    // Stay out of the way of the hero, the booking form and the footer.
    const targets = ["top", "preview-booking", "nandana-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const inView = new Set<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? inView.add(entry.target) : inView.delete(entry.target)
        );
        setHideFab(inView.size > 0);
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(help.whatsappMessage)}`;

  return (
    <>
      {!hideFab && (
        <button
          type="button"
          onClick={toggleQuickGuide}
          aria-expanded={quickGuideOpen}
          className="fixed bottom-5 right-6 z-30 hidden min-h-[44px] items-center gap-2 rounded-full border border-[#14231B]/15 bg-white px-4 text-[13px] font-semibold text-[#14231B] shadow-[0_8px_24px_rgba(8,20,13,0.14)] transition-colors hover:border-[#14231B]/40 md:inline-flex"
        >
          <MessageSquare className="h-4 w-4" />
          {help.button}
        </button>
      )}

      {quickGuideOpen && (
        <div
          role="dialog"
          aria-label={help.title}
          className="fixed bottom-[74px] right-3 z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[#12432E]/25 bg-white shadow-[0_18px_44px_rgba(16,28,22,0.18)] md:right-6 md:bottom-[78px]"
        >
          <div className="flex items-center justify-between bg-[#0B2C1D] px-4 py-3.5 text-white">
            <strong className="text-sm font-semibold">{help.title}</strong>
            <button
              type="button"
              onClick={() => setQuickGuideOpen(false)}
              aria-label="Close questions"
              className="rounded p-1 text-white/80 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[360px] space-y-2 overflow-y-auto p-4">
            {activeAnswer && (
              <div className="mb-2.5 rounded-lg border-l-[3px] border-[#12432E] bg-[#EFF5F0] p-3 text-xs leading-relaxed text-[#101C16]">
                {activeAnswer}
              </div>
            )}

            {help.answers.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveAnswer(item.answer)}
                className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
              >
                {item.question}
              </button>
            ))}

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => nandanaTrack("Contact", { channel: "quick_guide_wa" })}
              className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              {help.whatsappButton}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
