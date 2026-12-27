"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";

/**
 * Low-friction floating quick-contact dock that appears after scrolling past the hero.
 */
export function ContactDockView({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 420;
      // Never sit on top of a form the visitor is filling in.
      const overForm = Array.from(document.querySelectorAll("main form")).some((form) => {
        const r = form.getBoundingClientRect();
        return r.top < window.innerHeight && r.bottom > 0;
      });
      setVisible(window.scrollY > 480 && !nearBottom && !overForm);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-lg border border-[var(--onr-hairline)] bg-white px-4 py-2.5 text-xs font-medium text-[var(--onr-deep-blue)] shadow-sm transition-colors duration-150 hover:border-[var(--onr-deep-blue)] hover:bg-[var(--onr-deep-blue)] hover:text-white"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>{label}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
