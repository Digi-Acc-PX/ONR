"use client";

import React, { useEffect, useRef, useState } from "react";

interface InteractiveSectionShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps any homepage section with:
 * - Smooth GPU-accelerated scroll reveal on mobile & desktop
 * - 60fps pointer-following ambient spotlight without React re-render overhead
 */
export function InteractiveSectionShell({
  children,
  className = "",
}: InteractiveSectionShellProps) {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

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
      { threshold: 0.05, rootMargin: "0px 0px -3% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    const spot = spotRef.current;
    if (!el || !spot) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.opacity = "1";
    spot.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(36, 84, 122, 0.065), transparent 68%)`;
  }

  function handlePointerLeave() {
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative transition-[transform,opacity] duration-500 ease-out will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-90"
      } ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
