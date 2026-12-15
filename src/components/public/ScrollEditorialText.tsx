"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollEditorialTextProps {
  text: string;
  className?: string;
}

export function ScrollEditorialText({ text, className }: ScrollEditorialTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    function onScroll() {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.35;
      const ratio = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setProgress(ratio);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const threshold = idx / words.length;
        const opacity = progress >= threshold ? 1 : 0.28;
        return (
          <span
            key={idx}
            style={{ opacity, transition: "opacity 0.25s ease-out" }}
            className="inline-block"
          >
            {word}&nbsp;
          </span>
        );
      })}
    </p>
  );
}
