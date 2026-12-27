"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { useNandanaContent } from "./content";
import { photoSrc } from "@/lib/site-content/photo";
import { bodyText, h2, h3, sectionPad, tab, textLink, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export function LivingEarthExplorer() {
  const { plot } = useNandanaContent();
  const zones = plot.areas;
  const { addSanctuaryPref, scrollToBooking } = useNandanaExperience();
  const [activeIdx, setActiveIdx] = useState(0);

  const current = zones[activeIdx] ?? zones[0];

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    addSanctuaryPref(zones[idx].title);
    nandanaTrack("InteractiveIntent", {
      action: "living_earth_zone",
      zone: zones[idx].title,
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
          <h2 className={h2}>{plot.title}</h2>
          <p className={`max-w-[44ch] ${bodyText}`}>{plot.intro}</p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.45fr_0.55fr] lg:gap-12">
          <div className="min-w-0">
            {/* 16:9 to match the source render, so the markers stay on their zones. */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#E6ECE5]">
              <Image
                src={photoSrc(plot.photo, "w")}
                alt={plot.photoDescription}
                fill
                unoptimized
                className="object-cover"
              />

              {zones.map((zone, i) => {
                const isActive = activeIdx === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelect(i)}
                    aria-label={zone.title}
                    aria-pressed={isActive}
                    style={{ top: `${zone.markerFromTop}%`, left: `${zone.markerFromLeft}%` }}
                    className="absolute z-[4] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold shadow-[0_4px_14px_rgba(8,20,13,0.4)] sm:h-10 sm:w-10 ${
                        isActive
                          ? "border-white bg-[#12432E] text-white"
                          : "border-[#12432E] bg-white text-[#12432E]"
                      }`}
                    >
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-x-4 border-b border-[#14231B]/15 sm:flex sm:gap-6">
              {zones.map((zone, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={activeIdx === i}
                  onClick={() => handleSelect(i)}
                  className={`${tab(activeIdx === i)} !whitespace-normal text-left sm:!whitespace-nowrap`}
                >
                  {zone.tab}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#07547A]">{current.badge}</p>
            <h3 className={`mt-2 ${h3}`}>{current.title}</h3>
            <div className="relative my-4 aspect-video w-full overflow-hidden rounded-xl">
              <Image src={photoSrc(current.photo, "w")} alt={current.title} fill unoptimized className="object-cover" />
            </div>
            <p className={bodyText}>{current.text}</p>
            <button type="button" onClick={() => scrollToBooking("living_earth_walk")} className={`mt-3 ${textLink}`}>
              {plot.visitLink}
            </button>
            <p className="mt-4 border-t border-[#14231B]/12 pt-3 text-xs leading-relaxed text-[#5A6A61]">
              {plot.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
