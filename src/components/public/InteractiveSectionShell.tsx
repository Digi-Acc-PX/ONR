"use client";

import React, { useEffect, useRef, useState } from "react";

interface InteractiveSectionShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps any homepage section with:
 * - Scroll-driven reveal + subtle depth scale on mobile & desktop scroll
 * - Subtle mouse-following ambient spotlight on desktop hover
 */
export function InteractiveSectionShell({
  children,
  className = "",
}: InteractiveSectionShellProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
      setVisible(false);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative transition-all duration-700 ease-out ${
        visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.99] opacity-0"
      } ${className}`}
    >
      {spot.active && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(36, 84, 122, 0.055), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
