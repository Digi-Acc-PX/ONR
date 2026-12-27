"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { bodyText, h2, sectionPad, textLink, wrap } from "./ui";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const PRESETS = [
  { label: "Friday 6 PM · City Rush", split: 76 },
  { label: "Saturday 7 AM · Stepping In", split: 46 },
  { label: "Sunday 9 AM · Golden Calm", split: 14 },
];

interface CityVsNandanaVeilProps {
  rightImage?: string;
  leftImage?: string;
}

export function CityVsNandanaVeil({ rightImage, leftImage }: CityVsNandanaVeilProps) {
  const { scrollToBooking } = useNandanaExperience();
  const [splitPct, setSplitPct] = useState(46);
  const [activePreset, setActivePreset] = useState<number | null>(1);
  const cardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, raw));
    setSplitPct(clamped);
    setActivePreset(null);
  };

  const sense =
    splitPct > 62
      ? {
          modeLabel: "Friday 6 PM · City Loop",
          air: "Recirculated AC air, evening traffic hum, and ₹20,000+ resort weekends you never own.",
          ground: "Elevators, basement parking, and tiled floors from Monday through Friday.",
          space: "Crowded city lanes, shared walls, and zero personal open earth.",
        }
      : splitPct > 25
        ? {
            modeLabel: "Saturday 7 AM · Stepping In",
            air: "Turning off NH-44 into Eadulapally—windows roll down as fresh breeze replaces city noise.",
            ground:
              "Stepping barefoot onto cool morning soil and grass—a grounding habit for families.",
            space: "Approx. 4 cottages per acre across a 60-acre walled estate—room to breathe.",
          }
        : {
            modeLabel: "Sunday 9 AM · Golden Calm",
            air: "Unfiltered countryside morning air under 1,585+ planned avenue trees and open sky.",
            ground:
              "800 sq. yd. of freehold living earth for barefoot play, kitchen gardens & native dairy.",
            space:
              "Your own private weekend sanctuary with Mon–Fri estate care and Swiggy minutes away.",
          };

  return (
    <section
      id="city-loop"
      data-cms-section="city_loop"
      className={`bg-[#F8F8F4] ${sectionPad}`}
    >
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={`max-w-[18ch] ${h2}`}>The City Weekend Loop vs. Nandana Living Canopy</h2>

          <div
            className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-[#14231B]/15 p-1 sm:flex sm:w-auto sm:rounded-full"
            role="group"
            aria-label="Atmosphere time presets"
          >
            {PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={activePreset === idx}
                onClick={() => {
                  setSplitPct(preset.split);
                  setActivePreset(idx);
                  nandanaTrack("InteractiveIntent", {
                    action: "city_loop_preset",
                    preset: preset.label,
                  });
                }}
                className={`min-h-[44px] rounded-xl px-2 text-xs font-semibold sm:rounded-full sm:px-4 sm:text-[13px] transition-colors ${
                  activePreset === idx
                    ? "bg-[#12432E] text-white"
                    : "text-[#3C4C43] hover:bg-[#14231B]/5"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div
              ref={cardRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              aria-label="Interactive before and after weekend comparison slider"
              className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl sm:aspect-[16/10]"
            >
              <Image
                src={rightImage || "/media/nandana/single-plot-1000-concept.jpg"}
                alt="Nandana 800 sq. yd. living earth around 200 sq. yd. cottage"
                fill
                unoptimized
                className="object-cover"
              />
              <span className="absolute bottom-3 right-2 whitespace-nowrap rounded-full bg-[#12432E] px-2 py-1.5 text-[11px] sm:right-3 sm:px-3 sm:text-xs font-semibold text-white">
                Nandana · 60 Acres
              </span>

              <div
                className="absolute inset-0 z-[2]"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <Image
                  src={leftImage || "/media/nandana/hero-entrance.jpg"}
                  alt="Muted city weekend contrast"
                  fill
                  unoptimized
                  className="object-cover brightness-110 contrast-75 grayscale"
                />
                <span className="absolute bottom-3 left-2 whitespace-nowrap rounded-full bg-white px-2 py-1.5 text-[11px] sm:left-3 sm:px-3 sm:text-xs font-semibold text-[#14231B]">
                  The City Weekend Loop
                </span>
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-y-0 z-[4] w-0.5 -translate-x-1/2 bg-white"
                style={{ left: `${splitPct}%` }}
              />
              <div
                role="slider"
                tabIndex={0}
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={Math.round(splitPct)}
                aria-label="Drag to compare City Weekend Loop vs Nandana"
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") setSplitPct((p) => Math.max(8, p - 5));
                  if (e.key === "ArrowRight") setSplitPct((p) => Math.min(92, p + 5));
                }}
                style={{ left: `${splitPct}%` }}
                className="absolute top-1/2 z-[5] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-base font-bold text-[#14231B] shadow-[0_6px_20px_rgba(8,20,13,0.3)]"
              >
                ↔
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-5 text-[13px] leading-relaxed sm:gap-8 sm:text-sm">
              <div className="text-[#5A6A61]">
                <p className="mb-2 font-semibold text-[#14231B]">
                  ₹30 Lakhs in 10 years on crowded resorts you never own.
                </p>
                <p>15 resorts/yr × ₹20,000: ₹3L/year gone every year.</p>
                <p>₹2 Cr Gachibowli flat: 0 sq. ft. of freehold earth.</p>
              </div>
              <div className="text-[#3C4C43]">
                <p className="mb-2 font-semibold text-[#12432E]">
                  800 sq. yd. of living earth around a 200 sq. yd. cottage.
                </p>
                <p>1,585+ avenue trees &amp; Mon–Fri estate care</p>
                <p>₹12,499 / sq. yd. First-30 launch land rate</p>
              </div>
            </div>
          </div>

          <div aria-live="polite">
            <p className="text-sm font-semibold text-[#07547A]">{sense.modeLabel}</p>
            <dl className="mt-3">
              {[
                ["Air & Quiet", sense.air],
                ["Ground & Wellbeing", sense.ground],
                ["Space & Privacy", sense.space],
              ].map(([term, detail]) => (
                <div key={term} className="border-t border-[#14231B]/12 py-4">
                  <dt className="text-sm font-semibold text-[#14231B]">{term}</dt>
                  <dd className={`mt-1 ${bodyText}`}>{detail}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={() => scrollToBooking("city_loop_sensory")} className={textLink}>
              Experience This Saturday in Person
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
