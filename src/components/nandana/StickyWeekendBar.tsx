"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Compass, MessageCircle } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export function StickyWeekendBar() {
  const { scrollToBooking, toggleQuickGuide } = useNandanaExperience();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    const bookingEl = document.getElementById("preview-booking");
    const footerEl = document.getElementById("nandana-footer");

    let pastHero = false;
    let bookingOrFooterInView = false;

    const update = () => {
      setVisible(pastHero && !bookingOrFooterInView);
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        pastHero = !entries[0]?.isIntersecting;
        update();
      },
      { threshold: 0.1 }
    );

    const endObserver = new IntersectionObserver(
      (entries) => {
        bookingOrFooterInView = entries.some((entry) => entry.isIntersecting);
        update();
      },
      { threshold: 0.08 }
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (bookingEl) endObserver.observe(bookingEl);
    if (footerEl) endObserver.observe(footerEl);

    return () => {
      heroObserver.disconnect();
      endObserver.disconnect();
    };
  }, []);

  const waUrl =
    "https://wa.me/919581919198?text=" +
    encodeURIComponent(
      "Hi One Nine Rezo, I'd like to book a 90-minute Garden Kitchen Preview at NANDANA."
    );

  return (
    <>
      {/* Desktop Floating Left Preview Pill */}
      <div
        className={`fixed bottom-5 left-6 z-30 hidden items-center gap-3.5 rounded-xl border border-[#12432E]/25 bg-white/95 py-2 pl-4 pr-2.5 shadow-[0_10px_28px_rgba(16,28,22,0.12)] backdrop-blur-md transition-all duration-300 md:flex ${
          visible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
        aria-label="Weekend preview status"
      >
        <span className="text-xs font-semibold text-[#101C16] whitespace-nowrap">
          60-Acre Weekend Previews Open · Sat &amp; Sun
        </span>
        <button
          type="button"
          onClick={() => scrollToBooking("floating_reserve_slot")}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B71A2] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A] whitespace-nowrap"
        >
          <Calendar className="h-3.5 w-3.5" />
          Reserve Slot
        </button>
      </div>

      {/* Mobile Sticky Bottom Bar (<= 720px / < md) */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-[#12432E]/25 bg-[#FAF8F4]/98 px-3 py-2 backdrop-blur-md md:hidden"
        style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => nandanaTrack("Contact", { channel: "mobile_sticky_wa" })}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#12432E] bg-white px-2 text-[11px] font-bold uppercase tracking-[0.05em] text-[#0B2C1D]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={toggleQuickGuide}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#12432E]/25 bg-[#EFF5F0] px-2 text-[11px] font-bold uppercase tracking-[0.05em] text-[#0B2C1D]"
        >
          <Compass className="h-3.5 w-3.5" />
          Quick Guide
        </button>
        <button
          type="button"
          onClick={() => scrollToBooking("mobile_reserve_slot")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B71A2] px-2 text-[11px] font-bold uppercase tracking-[0.05em] text-white"
        >
          Reserve Slot
        </button>
      </div>
    </>
  );
}
