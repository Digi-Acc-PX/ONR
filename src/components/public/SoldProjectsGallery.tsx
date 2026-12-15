"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DeliveredProject } from "@/lib/content/archive";

interface SoldProjectsGalleryProps {
  projects: DeliveredProject[];
  onClose: () => void;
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

      {/* 7thCreation-Style Interactive Stacked Cards */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-4xl space-y-6 pb-16">
          {filtered.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveSlug(item.slug)}
              style={{ top: `${Math.min(idx * 14, 70)}px` }}
              className="group sticky block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#10141B] text-left shadow-[0_-12px_40px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[#C6A15B]/60"
            >
              {/* Subtle top ambient spotlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/10 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
              />

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-heading text-4xl font-semibold leading-none tracking-tight text-[#C6A15B]/75 sm:text-5xl">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> Sold Out
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-heading text-2xl font-semibold text-white transition-colors group-hover:text-[#E8D599] sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {item.area} · {item.type} · {item.size}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
                    <span>&#9654; Delivered &middot; View Gallery</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 md:col-span-5 md:aspect-auto md:min-h-[240px]">
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#10141B] via-transparent to-transparent opacity-60 md:opacity-80" />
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
