"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import {
  LANDMARK_POPUPS,
  NANDANA_CONFIG,
  NANDANA_FAQS,
  NANDANA_TIERS,
  type LandmarkPopup,
  type PlotTier,
} from "@/lib/nandana/config";

export function InteractiveLayoutAndMap() {
  const [activeTierId, setActiveTierId] = useState<PlotTier["id"]>("signature_1000");
  const [viewMode, setViewMode] = useState<"cad" | "3d">("cad");
  const [activeCategory, setActiveCategory] = useState<"All" | LandmarkPopup["category"]>("All");
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkPopup>(LANDMARK_POPUPS[3]);
  const [viewerVisible, setViewerVisible] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setViewerVisible(true);
          try {
            window.gtag?.("event", "view_3d_layout");
            window.fbq?.("trackCustom", "view_3d_layout");
          } catch {
            // Non-blocking
          }
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeTier = NANDANA_TIERS.find((t) => t.id === activeTierId) || NANDANA_TIERS[2];
  const visibleLandmarks =
    activeCategory === "All"
      ? LANDMARK_POPUPS
      : LANDMARK_POPUPS.filter((l) => l.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* 3D Master Layout Viewer & Tier Filter */}
      <div ref={viewerRef} className="rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6D0C4] pb-5 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C00]">
              221-Plot Master Plan
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1E2622]">
              Interactive 3D Master Layout
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-2 inline-flex rounded-md border border-[#D6D0C4] bg-[#F7F5EF] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("cad")}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  viewMode === "cad" ? "bg-white text-[#1B3B2B] shadow-xs" : "text-[#4E5A54]"
                }`}
              >
                Master / CAD
              </button>
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  viewMode === "3d" ? "bg-white text-[#1B3B2B] shadow-xs" : "text-[#4E5A54]"
                }`}
              >
                3D View
              </button>
            </div>
            {NANDANA_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveTierId(tier.id)}
                className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activeTierId === tier.id
                    ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                    : "border-[#D6D0C4] bg-[#F7F5EF] text-[#1E2622] hover:border-[#1B3B2B]"
                }`}
              >
                {tier.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="overflow-hidden rounded-lg border border-[#D6D0C4] bg-white lg:col-span-8">
            {viewerVisible && NANDANA_CONFIG.embed3dUrl ? (
              <iframe
                src={NANDANA_CONFIG.embed3dUrl}
                title="NANDANA Interactive 3D Master Layout"
                className="aspect-[16/10] w-full"
                loading="lazy"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={viewMode === "3d" ? activeTier.renderImage : activeTier.layoutImage}
                alt={`NANDANA ${activeTier.shortLabel} ${viewMode === "3d" ? "3D perspective" : "master layout"}`}
                className={`aspect-[16/10] w-full bg-white ${
                  viewMode === "3d" ? "object-cover" : "object-contain p-3"
                }`}
              />
            )}
          </div>
          <div className="space-y-4 lg:col-span-4">
            <span className="inline-block rounded-full bg-[#F7F5EF] px-3 py-1 text-xs font-semibold text-[#A67C00]">
              {activeTier.label}
            </span>
            <p className="text-sm leading-relaxed text-[#4E5A54]">
              Featuring{" "}
              <strong className="tabular-nums text-[#1E2622]">
                {activeTier.earthSqYd} sq. yd.
              </strong>{" "}
              of open orchard earth and{" "}
              <strong className="tabular-nums text-[#1E2622]">
                {activeTier.cottageSqYd} sq. yd.
              </strong>{" "}
              private cottage footprint—ideal for {activeTier.buyerFit}.
            </p>
            <div className="rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] p-4">
              <div className="text-xs text-[#4E5A54]">Estimated All-In Cottage</div>
              <div className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold tabular-nums text-[#1B3B2B]">
                {activeTier.allInCottageDisplay}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clickable Corridor Landmarks */}
      <div className="rounded-xl border border-[#D6D0C4] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6D0C4] pb-5 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C00]">
              Corridor Proof · Eadulapally, Nandigama Mandal
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#1E2622]">
              Signal-Free Access &amp; Growth Anchors
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "Commute", "Growth", "Lifestyle"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? "border-[#1B3B2B] bg-[#1B3B2B] text-white"
                    : "border-[#D6D0C4] bg-[#F7F5EF] text-[#4E5A54] hover:border-[#1B3B2B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {visibleLandmarks.map((item) => {
            const active = selectedLandmark.name === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedLandmark(item)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium transition-all ${
                  active
                    ? "border-[#1B3B2B] bg-[#1B3B2B] text-white shadow-sm"
                    : "border-[#D6D0C4] bg-[#F7F5EF] text-[#1E2622] hover:border-[#1B3B2B]"
                }`}
              >
                <MapPin className={`h-3.5 w-3.5 ${active ? "text-[#A67C00]" : "text-[#1B3B2B]"}`} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D6D0C4] bg-[#F7F5EF] px-5 py-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A67C00]">
              {selectedLandmark.category}
            </span>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#1E2622]">
              {selectedLandmark.name}
            </h4>
          </div>
          <span className="rounded-md bg-white px-4 py-2 text-sm font-semibold tabular-nums text-[#1B3B2B] shadow-xs">
            {selectedLandmark.driveTime}
          </span>
        </div>
      </div>
    </div>
  );
}

export function NandanaFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D6D0C4] rounded-xl border border-[#D6D0C4] bg-white">
      {NANDANA_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="px-6 py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#1E2622] sm:text-lg">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#1B3B2B] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-[#4E5A54]">{faq.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
