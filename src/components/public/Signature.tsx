"use client";

import React, { useEffect, useRef, useState } from "react";

interface SignatureProps {
  name: string;
  role: string;
}

/** Handwritten founder signature that writes itself when scrolled into view. */
export function Signature({ name, role }: SignatureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"hidden" | "shown">("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("shown");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-6 inline-block max-w-full overflow-hidden">
      <p
        data-state={state}
        className="signature-ink select-none pr-4 text-[2.75rem] leading-[1.15] text-[var(--onr-deep-blue)] sm:text-[3.75rem]"
        aria-label={`Signature of ${name}`}
      >
        {name}
      </p>
      <svg viewBox="0 0 300 10" className="-mt-1 h-2.5 w-64 sm:w-80" aria-hidden>
        <path
          data-state={state}
          className="signature-rule"
          d="M2 6 C 60 1, 120 9, 180 5 S 270 3, 298 6"
          fill="none"
          stroke="var(--onr-deep-blue)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--onr-secondary-text)]">
        {name} — {role}
      </p>
    </div>
  );
}
