"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { DevelopmentsOwn } from "@/lib/site-content/areas/developments";
import { photoSrc } from "@/lib/site-content/photo";

interface SoldProjectsGalleryProps {
  words: DevelopmentsOwn["delivered"];
  onClose: () => void;
}

export function SoldProjectsGallery({ words, onClose }: SoldProjectsGalleryProps) {
  // Position stands in for an identifier: two projects may share a name.
  const projects = useMemo(
    () => words.projects.map((p, i) => ({ ...p, slug: String(i), image: p.photo && photoSrc(p.photo, "w") })),
    [words.projects]
  );
  const [mounted, setMounted] = useState(false);
  const [areaFilter, setAreaFilter] = useState<string>("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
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

  if (!mounted) return null;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={words.heading}
      className="fixed inset-0 z-[120] flex h-[calc(100dvh/var(--screen-scale))] w-screen flex-col bg-[#080B10] text-[#E6DECD]"
    >
      {/* Top Bar */}
      <div className="shrink-0 border-b border-white/10 bg-[#080B10] px-4 py-3.5 sm:px-8 sm:py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#C6A15B]">
              {words.heading}
            </p>
            <p className="mt-0.5 text-xs text-white/65">
              {words.countLine.replace("{shown}", String(filtered.length)).replace("{total}", String(projects.length))}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1">
              {areas.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setAreaFilter(a);
                    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                    areaFilter === a
                      ? "bg-[#C6A15B] text-[#11151A]"
                      : "text-white/70 hover:text-white"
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
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 text-xs font-medium text-white transition hover:bg-white/15"
            >
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">{words.closeButton}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Smooth 2-Column Architectural Showcase (Zero Sticky Overlap) */}
      <div
        ref={scrollContainerRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 pb-10 md:grid-cols-2">
          {filtered.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveSlug(item.slug)}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#10141B] text-left transition-colors duration-200 hover:border-[#C6A15B]/60"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                {item.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10141B] via-transparent to-black/25" />
                <div className="absolute inset-x-4 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-black/65 px-2.5 py-0.5 font-heading text-xs font-medium tabular-nums text-[#E8D599]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-black/65 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" /> {words.soldBadge}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-[#E8D599]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    {item.area}, {item.type}, {item.size}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#C6A15B]">
                  <span>{words.cardLine}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Viewport-Fitted Lightbox */}
      {activeItem && (
        <div className="fixed inset-0 z-[130] flex h-[calc(100dvh/var(--screen-scale))] w-screen flex-col bg-black/95 backdrop-blur-md">
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-8">
            <p className="text-xs font-medium text-white/75">
              {activeIndex + 1} / {filtered.length} — {activeItem.area}
            </p>
            <button
              type="button"
              onClick={() => setActiveSlug(null)}
              aria-label="Back to grid"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 text-xs font-medium text-white transition hover:bg-white/15"
            >
              <X className="h-4 w-4" />
              <span>{words.backButton}</span>
            </button>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden p-4 sm:p-6">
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
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlug(filtered[(activeIndex + 1) % filtered.length].slug)
                  }
                  aria-label="Next project"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-black/80 px-4 py-4 sm:px-8">
            <div>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                {words.largeBadge}
              </span>
              <h3 className="font-heading mt-1 text-xl font-semibold text-white sm:text-2xl">
                {activeItem.name}
              </h3>
              <p className="mt-0.5 text-xs text-white/70 sm:text-sm">
                {activeItem.area}, {activeItem.type}, {activeItem.size}
              </p>
            </div>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold text-[#11151A] transition hover:bg-[#d8b46d]"
            >
              {words.enquireButton} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );

  return createPortal(modalContent, document.body);
}
