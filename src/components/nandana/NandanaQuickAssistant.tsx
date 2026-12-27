"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, X } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const QUICK_ANSWERS: Record<string, string> = {
  loc: "NANDANA is at Eadulapally, 4 km off NH-44 near Shadnagar—10 min to Symbiosis University, 13 min to Shadnagar Govt. Hospital, 19 min to Kanha Shanti Vanam, and minutes to Shadnagar Town with active Swiggy delivery.",
  price:
    "Inaugural first-30 plot rate is ₹12,499/sq. yd. (plot cost only): ~₹1.25 Cr for 1,000 sq. yd. or ~₹83.33 L for 666.66 sq. yd. Currently open for EOI / Private Preview while TG RERA & LP are in process.",
  cottage:
    "No—plot ownership is independent of cottage construction. Enjoy your 80% open earth garden first and build an optional ~20% cottage whenever you choose (separate scope, cost & approvals).",
  visit:
    "Our 90-minute zero-pressure preview includes a 25-min estate drive (Kadamba avenue & Heritage Banyan), 35-min real plot walk, and 30-min Garden Kitchen refreshments + 7-day validity cost sheet.",
};

export function NandanaQuickAssistant() {
  const { quickGuideOpen, setQuickGuideOpen, toggleQuickGuide } = useNandanaExperience();
  const [activeAnswer, setActiveAnswer] = useState<string>("");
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

  const waUrl =
    "https://wa.me/919581919198?text=" +
    encodeURIComponent(
      "Hi One Nine Rezo, I have a quick question about NANDANA."
    );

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
          Quick Guide
        </button>
      )}

      {quickGuideOpen && (
        <div
          role="dialog"
          aria-label="Nandana Quick Guide"
          className="fixed bottom-[74px] right-3 z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[#12432E]/25 bg-white shadow-[0_18px_44px_rgba(16,28,22,0.18)] md:right-6 md:bottom-[78px]"
        >
          <div className="flex items-center justify-between bg-[#0B2C1D] px-4 py-3.5 text-white">
            <strong className="text-sm font-semibold">Nandana Quick Guide</strong>
            <button
              type="button"
              onClick={() => setQuickGuideOpen(false)}
              aria-label="Close quick guide"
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

            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.loc)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              Where is Nandana &amp; is Swiggy / Medical nearby?
            </button>
            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.price)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              What is the inaugural first-30 plot price?
            </button>
            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.cottage)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              Do I have to build a cottage right away?
            </button>
            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.visit)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              How does the 90-Minute Garden Kitchen Preview work?
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => nandanaTrack("Contact", { channel: "quick_guide_wa" })}
              className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              Chat With Specialist on WhatsApp
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
