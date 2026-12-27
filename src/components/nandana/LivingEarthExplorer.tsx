"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { bodyText, h2, h3, sectionPad, tab, textLink, wrap } from "./ui";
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

/** Each mediaUrl is a close-up of plot-top-view-1000.jpg, so photo and caption always match. */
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
    mediaUrl: "/media/nandana/zone-lawn.jpg",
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
    mediaUrl: "/media/nandana/zone-pavilion.jpg",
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
    mediaUrl: "/media/nandana/zone-courtyard.jpg",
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
    mediaUrl: "/media/nandana/zone-cottage.jpg",
    desc: "Stone-and-terracotta cottage with an upper sit-out terrace and private veranda—built only when and how you choose (separate scope & cost).",
  },
];

interface LivingEarthExplorerProps {
  plotImage?: string;
}

export function LivingEarthExplorer({ plotImage }: LivingEarthExplorerProps) {
  const { addSanctuaryPref, scrollToBooking } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(0);

  const current = EARTH_ZONES[activeIdx];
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
      className={`bg-[#EEF0EA] ${sectionPad}`}
    >
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={h2}>Your 1,000&nbsp;sq.&nbsp;yd., from above</h2>
          <p className={`max-w-[44ch] ${bodyText}`}>
            About 800 sq. yd. of open ground around an optional cottage of about 200 sq. yd.
            Tap a marker to look closer.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.45fr_0.55fr] lg:gap-12">
          <div className="min-w-0">
            {/* 16:9 to match the source render, so the markers stay on their zones. */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#E6ECE5]">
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
                    className="absolute z-[4] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold shadow-[0_4px_14px_rgba(8,20,13,0.4)] sm:h-10 sm:w-10 ${
                        isActive
                          ? "border-white bg-[#12432E] text-white"
                          : "border-[#12432E] bg-white text-[#12432E]"
                      }`}
                    >
                      {zone.id + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-4 border-b border-[#14231B]/15 sm:flex sm:gap-6">
              {EARTH_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  aria-pressed={activeIdx === zone.id}
                  onClick={() => handleSelect(zone.id)}
                  className={`${tab(activeIdx === zone.id)} !whitespace-normal text-left sm:!whitespace-nowrap`}
                >
                  {zone.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#07547A]">{current.shareBadge}</p>
            <h3 className={`mt-2 ${h3}`}>{current.title}</h3>
            <div className="relative my-4 aspect-video w-full overflow-hidden rounded-xl">
              <Image src={current.mediaUrl} alt={current.title} fill unoptimized className="object-cover" />
            </div>
            <p className={bodyText}>{current.desc}</p>
            <button type="button" onClick={() => scrollToBooking("living_earth_walk")} className={`mt-3 ${textLink}`}>
              Stand on a real 1,000 sq. yd. plot
            </button>
            <p className="mt-4 border-t border-[#14231B]/12 pt-3 text-xs leading-relaxed text-[#5A6A61]">
              Land ownership is independent of optional cottage construction (separate scope, cost
              &amp; approvals).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
