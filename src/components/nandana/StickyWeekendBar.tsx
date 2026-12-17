"use client";

import React, { useEffect, useState } from "react";
import { Calendar } from "lucide-react";

export function StickyWeekendBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let bookingOrFooterInView = false;

    const updateVisibility = () => {
      setVisible(window.scrollY > 560 && !bookingOrFooterInView);
    };

    const targets = [
      document.getElementById("preview-booking"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        bookingOrFooterInView = entries.some((e) => e.isIntersecting);
        updateVisibility();
      },
      { threshold: 0.05 }
    );

    targets.forEach((t) => observer.observe(t));
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-16 left-4 z-40 hidden items-center gap-3 rounded-lg border border-[#E6D9D0] bg-white px-3.5 py-2 text-xs text-[#20272B] shadow-md md:bottom-5 md:flex">
      <span className="font-medium">60-Acre Weekend Previews Open · Sat &amp; Sun</span>
      <a
        href="#preview-booking"
        className="inline-flex items-center gap-1.5 rounded-md bg-[#0B71A2] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#12709D]"
      >
        <Calendar className="h-3.5 w-3.5" />
        Reserve Slot
      </a>
    </div>
  );
}
