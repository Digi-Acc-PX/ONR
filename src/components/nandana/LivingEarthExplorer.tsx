"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

interface EarthZone {
  id: number;
  pinTop: string;
  pinLeft: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  mediaUrl: string;
  desc: string;
}

const EARTH_ZONES: EarthZone[] = [
  {
    id: 0,
    pinTop: "62%",
    pinLeft: "32%",
    tabLabel: "1 · Lawn & Sand Pit",
    eyebrow: "01 · Part of 80% Open Earth",
    title: "Barefoot Lawn & Isuka Tinnelu",
    mediaUrl: "/media/nandana/sports-courts.jpg",
    desc: "Soft morning grass and a traditional sand pit where children play barefoot under open sky.",
  },
  {
    id: 1,
    pinTop: "32%",
    pinLeft: "66%",
    tabLabel: "2 · Kitchen Garden",
    eyebrow: "02 · Part of 80% Open Earth",
    title: "Kitchen & Medicinal Herb Garden",
    mediaUrl: "/media/nandana/garden-kitchen.jpg",
    desc: "Grow fresh coriander, gongura, tomatoes, and seasonal greens steps from your kitchen.",
  },
  {
    id: 2,
    pinTop: "72%",
    pinLeft: "72%",
    tabLabel: "3 · Orchard & Dairy",
    eyebrow: "03 · Part of 80% Open Earth",
    title: "Orchard & Native Dairy Corner",
    mediaUrl: "/media/nandana/open-dining.jpg",
    desc: "Mango, guava, and shade trees with room to nurture native cows or country hens.",
  },
  {
    id: 3,
    pinTop: "30%",
    pinLeft: "26%",
    tabLabel: "4 · Optional Cottage",
    eyebrow: "04 · 20% Optional Footprint",
    title: "Optional Weekend Cottage (~200 Sq. Yd.)",
    mediaUrl: "/media/nandana/canopy-house.jpg",
    desc: "Compact sunlit veranda cottage built only when and how you choose—separate scope & cost.",
  },
];

interface LivingEarthExplorerProps {
  plotImage?: string;
  galleryImages?: Array<{ url: string; alt?: string }>;
}

export function LivingEarthExplorer({ plotImage, galleryImages }: LivingEarthExplorerProps) {
  const { addSanctuaryPref } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(0);

  const current = EARTH_ZONES[activeIdx];
  const currentZoneImage = galleryImages?.[activeIdx]?.url || current.mediaUrl;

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
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
          80% Open Earth · 20% Optional Cottage
        </p>
        <h2 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
          Tap a marker to walk <span className="italic text-[#12432E]">1,000 sq. yd.</span>
        </h2>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
          {/* Interactive Aerial Plot Canvas */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#12432E]/25 bg-[#F3EFE7]">
            <Image
              src={plotImage || "/media/nandana/single-plot-1000-concept.jpg"}
              alt="Aerial garden view of 1,000 sq. yd. NANDANA plot"
              fill
              unoptimized
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6%] z-[2] border border-white/80"
            />

            {EARTH_ZONES.map((zone) => {
              const isActive = activeIdx === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelect(zone.id)}
                  aria-label={zone.title}
                  style={{ top: zone.pinTop, left: zone.pinLeft }}
                  className={`absolute z-[4] inline-flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-[0_4px_14px_rgba(12,46,31,0.28)] transition-transform ${
                    isActive
                      ? "scale-115 border-white bg-[#0B2C1D] text-white"
                      : "border-[#12432E] bg-[#FAF8F4]/95 text-[#0B2C1D] hover:scale-105"
                  }`}
                >
                  {zone.id + 1}
                </button>
              );
            })}
          </div>

          {/* Zone Detail Panel */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
              {current.eyebrow}
            </div>
            <h3 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(1.42rem,2.4vw,2rem)] font-medium leading-[1.16] text-[#101C16]">
              {current.title}
            </h3>

            <div className="relative my-3 aspect-video w-full overflow-hidden rounded-lg border border-[#12432E]/15 bg-white">
              <Image
                src={currentZoneImage}
                alt={current.title}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <p className="m-0 text-sm leading-relaxed text-[#283B32]">{current.desc}</p>

            <div className="mt-3.5 grid grid-cols-2 gap-2">
              {EARTH_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelect(zone.id)}
                  className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                    activeIdx === zone.id
                      ? "border-[#12432E] bg-[#12432E] text-white"
                      : "border-[#12432E]/25 bg-white text-[#283B32] hover:border-[#12432E]"
                  }`}
                >
                  {zone.tabLabel}
                </button>
              ))}
            </div>

            <p className="mt-2.5 text-xs text-[#4A5F54]">
              Land ownership is independent of optional cottage construction (separate scope, cost
              &amp; approvals).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
