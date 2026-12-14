"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";

/**
 * Low-friction floating quick-contact dock that appears after scrolling past the hero.
 */
export function ContactDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 420;
      setVisible(window.scrollY > 480 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Link
        href="/contact"
        className="inline-flex items-center gap-2.5 rounded-full border border-[var(--onr-hairline)] bg-white/95 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)] shadow-lg backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-[var(--onr-deep-blue)] hover:text-white"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Enquire</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
