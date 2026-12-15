"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface MarqueeTile {
  src: string;
  label: string;
  href: string;
}

const ROW_1: MarqueeTile[] = [
  { src: "/projects/nandana/footage/hero-morning-sky.jpg", label: "NANDANA · 60-Acre Estate", href: "/nandana" },
  { src: "/projects/mycasa/street.jpg", label: "Bollineni's MyCasa · Villas", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/garden-kitchen-pavilion.jpg", label: "Garden Kitchen Pavilion", href: "/nandana" },
  { src: "/projects/mycasa/clubhouse.jpg", label: "50,000 sft Clubhouse", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/entry-gateway.jpg", label: "NANDANA Entry Gateway", href: "/nandana" },
];

const ROW_2: MarqueeTile[] = [
  { src: "/projects/nandana/footage/private-plunge-pool.jpg", label: "80/20 Private Plunge Pool", href: "/nandana" },
  { src: "/projects/mycasa/gardens.jpg", label: "MyCasa Central Gardens", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/clubhouse-aerial.jpg", label: "Orchard Clubhouse Aerial", href: "/nandana" },
  { src: "/projects/mycasa/yoga-deck.jpg", label: "Outdoor Wellness & Yoga", href: "/projects/bollinenis-mycasa" },
  { src: "/projects/nandana/footage/open-dining-twilight.jpg", label: "Twilight Estate Dining", href: "/nandana" },
];

export function ArchitecturalMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const val = (window.scrollY - top + window.innerHeight) * 0.22;
      setOffset(val);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const row1 = [...ROW_1, ...ROW_1, ...ROW_1];
  const row2 = [...ROW_2, ...ROW_2, ...ROW_2];

  return (
    <section
      ref={sectionRef}
      aria-label="Architectural Footage Gallery"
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
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3">
                  <span className="text-[11px] font-medium text-white">{tile.label}</span>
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
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3">
                  <span className="text-[11px] font-medium text-white">{tile.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
