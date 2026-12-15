"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface MarqueeTile {
  src: string;
  label: string;
  href: string;
}

const ROW_1: MarqueeTile[] = [
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "80% Living Soil · Nandhana", href: "/nandana" },
  { src: "/projects/nandana/footage/private-plunge-pool.jpg", label: "Private Plunge Pools", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Morning Verandas", href: "/nandana" },
  { src: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", label: "Garden Kitchen", href: "/nandana" },
  { src: "/projects/mycasa/street.jpg", label: "Triplex Architecture · MyCasa", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "Gated Estates", href: "/nandana" },
];

const ROW_2: MarqueeTile[] = [
  { src: "/projects/nandana/footage/open-dining-twilight.jpg", label: "Starry Sky Decks", href: "/nandana" },
  { src: "/projects/nandana/footage/clubhouse-aerial.jpg", label: "Orchard Walks", href: "/nandana" },
  { src: "/projects/mycasa/gardens.jpg", label: "Central Landscaped Spine", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "222 Signature Plots", href: "/nandana" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "30-Min Airport Access", href: "/nandana" },
  { src: "/projects/nandana/footage/veranda-morning.jpg", label: "Built for Generations", href: "/about" },
];

export function ArchitecturalMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onScroll() {
      if (paused) return;
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const val = (window.scrollY - top + window.innerHeight) * 0.22;
      setOffset(val);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [paused]);

  const row1 = [...ROW_1, ...ROW_1, ...ROW_1];
  const row2 = [...ROW_2, ...ROW_2, ...ROW_2];

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="One Nine Rezo Brand Worldview"
      className="overflow-hidden bg-[var(--onr-soft-bg)] py-10 sm:py-14"
    >
      <div className="space-y-3.5">
        <div className="overflow-hidden">
          <div
            className="flex gap-3.5"
            style={{ transform: `translateX(${-(offset % 600)}px)`, willChange: "transform" }}
          >
            {row1.map((tile, idx) => (
              <Link
                key={`r1-${idx}`}
                href={tile.href}
                className="group relative h-[170px] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--onr-hairline)] sm:h-[210px] sm:w-[340px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.label}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.98] contrast-[1.03] saturate-[0.96] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5">
                  <span className="text-[11px] font-semibold tracking-wide text-white">{tile.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-3.5"
            style={{ transform: `translateX(${(offset % 600) - 320}px)`, willChange: "transform" }}
          >
            {row2.map((tile, idx) => (
              <Link
                key={`r2-${idx}`}
                href={tile.href}
                className="group relative h-[170px] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[var(--onr-hairline)] sm:h-[210px] sm:w-[340px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.label}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.98] contrast-[1.03] saturate-[0.96] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5">
                  <span className="text-[11px] font-semibold tracking-wide text-white">{tile.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
