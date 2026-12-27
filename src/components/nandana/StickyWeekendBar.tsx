"use client";

import React from "react";
import { Compass, MessageCircle } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";
import { useNandanaContent } from "./content";

export function StickyWeekendBar() {
  const { scrollToBooking, toggleQuickGuide } = useNandanaExperience();
  const { phoneBar, contact } = useNandanaContent();
  const waUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(phoneBar.whatsappMessage)}`;

  return (
    <>
      {/* Desktop keeps the header's booking button; only phones need a bar. */}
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
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#12432E] bg-white whitespace-nowrap px-2 text-[13px] font-semibold text-[#0B2C1D]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {phoneBar.whatsapp}
        </a>
        <button
          type="button"
          onClick={toggleQuickGuide}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#12432E]/25 bg-[#EFF5F0] whitespace-nowrap px-2 text-[13px] font-semibold text-[#0B2C1D]"
        >
          <Compass className="h-3.5 w-3.5" />
          {phoneBar.questions}
        </button>
        <button
          type="button"
          onClick={() => scrollToBooking("mobile_reserve_slot")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B71A2] whitespace-nowrap px-2 text-[13px] font-semibold text-white"
        >
          {phoneBar.book}
        </button>
      </div>
    </>
  );
}
