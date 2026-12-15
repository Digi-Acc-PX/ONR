"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DeliveredProject } from "@/lib/content/archive";

interface SoldProjectsGalleryProps {
  projects: DeliveredProject[];
  onClose: () => void;
}

function tileAspect(index: number): string {
  return index % 5 === 2 ? "aspect-[3/4]" : index % 7 === 0 ? "aspect-square" : "aspect-[4/5]";
}

export function SoldProjectsGallery({ projects, onClose }: SoldProjectsGalleryProps) {
  const [areaFilter, setAreaFilter] = useState<string>("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const areas = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.area)))],
    [projects]
  );

  const filtered = useMemo(
    () => (areaFilter === "All" ? projects : projects.filter((p) => p.area === areaFilter)),
    [projects, areaFilter]
  );

  const activeIndex = activeSlug ? filtered.findIndex((p) => p.slug === activeSlug) : -1;
  const activeItem = activeIndex >= 0 ? filtered[activeIndex] : null;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (activeItem) setActiveSlug(null);
        else onClose();
      }
      if (!activeItem) return;
      if (e.key === "ArrowRight") {
        setActiveSlug(filtered[(activeIndex + 1) % filtered.length]?.slug ?? null);
      }
      if (e.key === "ArrowLeft") {
        setActiveSlug(filtered[(activeIndex - 1 + filtered.length) % filtered.length]?.slug ?? null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItem, activeIndex, filtered, onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#080B10] text-[#E6DECD]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C6A15B]">
            Delivered Track Record
          </p>
          <p className="mt-1 text-xs text-white/60">
            {projects.length} completed &amp; sold out developments across Hyderabad
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-white/15 p-1">
            {areas.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAreaFilter(a)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider transition ${
                  areaFilter === a
                    ? "bg-[#C6A15B] text-[#11151A]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {a}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Magazine Masonry Grid */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
        <div className="columns-2 gap-3.5 [column-fill:_balance] sm:columns-3 sm:gap-4 lg:columns-4">
          {filtered.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveSlug(item.slug)}
              style={{ breakInside: "avoid" }}
              className="group relative mb-3.5 block w-full overflow-hidden rounded-xl border border-white/10 bg-slate-900 text-left sm:mb-4"
            >
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${tileAspect(
                    idx
                  )}`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
                <CheckCircle2 className="h-3 w-3" /> Sold Out
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <div className="font-heading text-sm font-semibold text-white sm:text-base">
                  {item.name}
                </div>
                <div className="mt-0.5 text-[11px] text-white/70">
                  {item.area} · {item.type} · {item.size}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && (
        <div className="absolute inset-0 z-10 flex flex-col bg-black/95 backdrop-blur-md">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-xs text-white/60">
              {activeIndex + 1} / {filtered.length} — {activeItem.area}
            </p>
            <button
              type="button"
              onClick={() => setActiveSlug(null)}
              aria-label="Back to grid"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden px-4 pb-20">
            {activeItem.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeItem.image}
                alt={activeItem.name}
                className="h-full w-full object-contain"
              />
            )}

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlug(
                      filtered[(activeIndex - 1 + filtered.length) % filtered.length].slug
                    )
                  }
                  aria-label="Previous project"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-white/15 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlug(filtered[(activeIndex + 1) % filtered.length].slug)
                  }
                  aria-label="Next project"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-white/15 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="pointer-events-none absolute inset-x-5 bottom-6 flex flex-wrap items-end justify-between gap-4 sm:inset-x-8">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  Delivered &amp; Sold Out
                </span>
                <h3 className="font-heading mt-1 text-2xl font-semibold text-white sm:text-4xl">
                  {activeItem.name}
                </h3>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">
                  {activeItem.area} · {activeItem.type} · {activeItem.size}
                </p>
              </div>
              <Link
                href="/contact"
                onClick={onClose}
                className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold text-[#11151A] transition hover:bg-[#d8b46d]"
              >
                Enquire Upcoming Launches <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
