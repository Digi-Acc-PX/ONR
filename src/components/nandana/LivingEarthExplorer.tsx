"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface EarthZone {
  id: number;
  pinTop: string;
  pinLeft: string;
  shortPinLabel: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  shareBadge: string;
  mediaUrl: string;
  desc: string;
}

const EARTH_ZONES: EarthZone[] = [
  {
    id: 0,
    pinTop: "33%",
    pinLeft: "47%",
    shortPinLabel: "Living Lawn",
    tabLabel: "1 · Living Lawn & Trail",
    eyebrow: "01 · Part of 80% Open Earth (~800 Sq. Yd.)",
    title: "Barefoot Lawn & Stepping-Stone Trail",
    shareBadge: "80% Open Living Earth",
    mediaUrl: "/media/nandana/sports-courts.jpg",
    desc: "Expansive natural grass, flowering boundary hedges, and stone walkways—giving children barefoot play space and room for kitchen beds.",
  },
  {
    id: 1,
    pinTop: "14%",
    pinLeft: "77%",
    shortPinLabel: "Pavilion",
    tabLabel: "2 · Garden Pavilion",
    eyebrow: "02 · Part of 80% Open Earth",
    title: "Shaded Garden Pavilion & Orchard Corner",
    shareBadge: "Outdoor Hosting",
    mediaUrl: "/media/nandana/garden-kitchen.jpg",
    desc: "A breezy corner gazebo framed by tropical foliage and flowering shrubs for weekend family lunches, reading, and evening tea.",
  },
  {
    id: 2,
    pinTop: "64%",
    pinLeft: "26%",
    shortPinLabel: "Tree Courtyard",
    tabLabel: "3 · Tree Courtyard & Parking",
    eyebrow: "03 · Part of 80% Open Earth",
    title: "Tree Courtyard & 3-Car Lawn Pavers",
    shareBadge: "Arrival & Shade",
    mediaUrl: "/media/nandana/open-dining.jpg",
    desc: "A warm stone-plinth seating courtyard beneath a mature shade tree, paired with permeable grass-paver parking for visiting family and friends.",
  },
  {
    id: 3,
    pinTop: "49%",
    pinLeft: "71%",
    shortPinLabel: "Cottage",
    tabLabel: "4 · Optional Cottage",
    eyebrow: "04 · 20% Optional Footprint (~200 Sq. Yd.)",
    title: "Optional Weekend Cottage & Terrace",
    shareBadge: "20% Optional Cottage",
    mediaUrl: "/media/nandana/canopy-house.jpg",
    desc: "Stone-and-terracotta cottage with an upper sit-out terrace and private veranda—built only when and how you choose (separate scope & cost).",
  },
];

interface LivingEarthExplorerProps {
  plotImage?: string;
  galleryImages?: Array<{ url: string; alt?: string }>;
}

export function LivingEarthExplorer({ plotImage, galleryImages }: LivingEarthExplorerProps) {
  const { addSanctuaryPref, scrollToBooking } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(0);

  const current = EARTH_ZONES[activeIdx];
  const currentZoneImage = galleryImages?.[activeIdx]?.url || current.mediaUrl;
  const topViewSrc = plotImage || "/media/nandana/plot-top-view-1000.jpg";

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    addSanctuaryPref(EARTH_ZONES[idx].title);
    nandanaTrack("InteractiveIntent", {
      action: "living_earth_zone",
      zone: EARTH_ZONES[idx].title,
    });
  };

  return (
    <section
      id="earth"
      data-cms-section="living_earth"
      className="border-t border-[#12432E]/15 bg-[#F3EFE7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
              80% Open Earth · 20% Optional Cottage
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
              Tap a marker to walk <span className="italic text-[#12432E]">1,000 sq. yd.</span>
            </h2>
          </div>

          <p className="m-0 max-w-[40ch] text-sm leading-relaxed text-[#283B32]">
            Explore the actual top-view layout of a 1,000 sq. yd. parcel—see how 800 sq. yd. of
            living earth surrounds a compact 200 sq. yd. optional cottage.
          </p>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.32fr_0.68fr] lg:gap-8">
          {/* Interactive Top-View Plot Canvas (16:9 to match source render) */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#12432E]/25 bg-[#E6ECE5] shadow-[0_12px_32px_rgba(16,28,22,0.08)]">
            <Image
              src={topViewSrc}
              alt="Top-view aerial layout of a 1,000 sq. yd. NANDANA plot showing 80% open earth and 20% optional cottage"
              fill
              unoptimized
              className="object-cover"
            />

            {EARTH_ZONES.map((zone) => {
              const isActive = activeIdx === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelect(zone.id)}
                  aria-label={zone.title}
                  aria-pressed={isActive}
                  style={{ top: zone.pinTop, left: zone.pinLeft }}
                  className="group absolute z-[4] -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span
                    className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold shadow-[0_6px_18px_rgba(11,44,29,0.36)] transition-transform sm:h-10 sm:w-10 ${
                      isActive
                        ? "scale-110 border-white bg-[#0B2C1D] text-white"
                        : "border-[#12432E] bg-[#FAF8F4]/95 text-[#0B2C1D] group-hover:scale-105"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -m-1.5 animate-ping rounded-full border border-white/70 opacity-60"
                      />
                    )}
                    {zone.id + 1}
                  </span>

                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold shadow-sm transition-opacity ${
                      isActive
                        ? "bg-[#0B2C1D] text-white opacity-100"
                        : "bg-white/95 text-[#101C16] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {zone.shortPinLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Zone Detail Panel */}
          <div className="rounded-2xl border border-[#12432E]/20 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#12432E]">
                {current.eyebrow}
              </div>
              <span className="rounded-full bg-[#EFF5F0] px-2.5 py-0.5 text-[11px] font-bold text-[#0B2C1D]">
                {current.shareBadge}
              </span>
            </div>

            <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-[clamp(1.42rem,2.3vw,1.9rem)] font-medium leading-[1.15] text-[#101C16]">
              {current.title}
            </h3>

            <div className="relative my-3.5 aspect-video w-full overflow-hidden rounded-xl border border-[#12432E]/15 bg-[#F3EFE7]">
              <Image
                src={currentZoneImage}
                alt={current.title}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <p className="m-0 text-sm leading-relaxed text-[#283B32]">{current.desc}</p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {EARTH_ZONES.map((zone) => {
                const active = activeIdx === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelect(zone.id)}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#12432E] bg-[#12432E] text-white"
                        : "border-[#12432E]/20 bg-[#FAF8F4] text-[#283B32] hover:border-[#12432E]"
                    }`}
                  >
                    {zone.tabLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToBooking("living_earth_walk")}
              className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Walk a Real 1,000 Sq. Yd. Plot This Weekend
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <p className="mt-2.5 text-[11px] leading-relaxed text-[#4A5F54]">
              Land ownership is independent of optional cottage construction (separate scope, cost
              &amp; approvals).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
