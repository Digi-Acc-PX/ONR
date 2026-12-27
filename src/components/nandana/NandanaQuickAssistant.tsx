"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, X } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const QUICK_ANSWERS: Record<string, string> = {
  loc: "NANDANA is at Eadulapally, 4 km off NH-44 near Shadnagar. Symbiosis University is 10 minutes away, Shadnagar Government Hospital 13 and Kanha Shanti Vanam 19. Shadnagar town, with Swiggy delivery, is minutes away.",
  price:
    "The first 30 plots are ₹12,499 per sq. yd., plot cost only: about ₹1.25 Cr for 1,000 sq. yd. or ₹83.33 L for 666.66 sq. yd. We are taking expressions of interest and private previews while TG RERA and LP approvals are in process.",
  cottage:
    "No. Owning the plot does not require building. Enjoy it as a garden first and add a cottage on about 20% of it whenever you choose. The cottage has its own scope, cost and approvals.",
  visit:
    "About 90 minutes, no pressure: a 25-minute estate drive past the Kadamba avenue and Heritage Banyan, a 35-minute walk on a real plot, then 30 minutes at the Garden Kitchen with refreshments and a cost sheet valid for 7 days.",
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
          Questions
        </button>
      )}

      {quickGuideOpen && (
        <div
          role="dialog"
          aria-label="Questions about Nandana"
          className="fixed bottom-[74px] right-3 z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[#12432E]/25 bg-white shadow-[0_18px_44px_rgba(16,28,22,0.18)] md:right-6 md:bottom-[78px]"
        >
          <div className="flex items-center justify-between bg-[#0B2C1D] px-4 py-3.5 text-white">
            <strong className="text-sm font-semibold">Questions about Nandana</strong>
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

            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.loc)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              Where is it, and what is nearby?
            </button>
            <button
              type="button"
              onClick={() => setActiveAnswer(QUICK_ANSWERS.price)}
              className="w-full rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-3 py-2.5 text-left text-xs font-semibold text-[#101C16] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              What do the first 30 plots cost?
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
              What happens on a visit?
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => nandanaTrack("Contact", { channel: "quick_guide_wa" })}
              className="mt-2 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              Ask us on WhatsApp
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
