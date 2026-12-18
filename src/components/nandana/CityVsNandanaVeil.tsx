"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  const [splitPct, setSplitPct] = useState(46);
  const [activePreset, setActivePreset] = useState<number | null>(1);
  const [cardWidth, setCardWidth] = useState<number>(640);
  const cardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const syncWidth = () => {
      if (cardRef.current) {
        setCardWidth(cardRef.current.offsetWidth);
      }
    };
    syncWidth();
    window.addEventListener("resize", syncWidth);
    return () => window.removeEventListener("resize", syncWidth);
  }, []);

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
          air: "Recirculated AC air, evening traffic hum, and ₹20,000+ resort weekends you never own.",
          ground: "Elevators, basement parking, and tiled floors from Monday through Friday.",
          space: "Crowded city lanes, shared walls, and zero personal open earth.",
        }
      : splitPct > 25
        ? {
            air: "Turning off NH-44 into Eadulapally—windows roll down as fresh breeze replaces city noise.",
            ground:
              "Stepping barefoot onto cool morning soil and grass—a grounding habit for families.",
            space: "Approx. 4 cottages per acre across a 60-acre walled estate—room to breathe.",
          }
        : {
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
      className="border-t border-[#12432E]/15 bg-[#FAF8F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-[family-name:var(--font-cormorant)] text-[clamp(1.75rem,3.2vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#101C16]">
            The City Weekend Loop vs. Nandana Living Canopy
          </h2>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Atmosphere time presets">
            {PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setSplitPct(preset.split);
                  setActivePreset(idx);
                  nandanaTrack("InteractiveIntent", {
                    action: "city_loop_preset",
                    preset: preset.label,
                  });
                }}
                className={`min-h-[38px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activePreset === idx
                    ? "border-[#12432E] bg-[#12432E] text-white"
                    : "border-[#12432E]/25 bg-white text-[#283B32] hover:border-[#12432E]"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1.28fr_0.72fr]">
          {/* Interactive Split Card */}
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
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[#12432E]/25 touch-pan-y"
          >
            {/* Right Layer: Nandana 60 Acres */}
            <div className="absolute inset-0">
              <Image
                src={rightImage || "/media/nandana/single-plot-1000-concept.jpg"}
                alt="Nandana 800 sq. yd. living earth around 200 sq. yd. cottage"
                fill
                unoptimized
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(12,46,31,0.42) 0%, rgba(18,67,46,0.68) 100%)",
                }}
              />
              <span className="absolute right-4 top-4 rounded-md bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0B2C1D]">
                Nandana · 60 Acres
              </span>
              <div className="absolute right-4 top-14 max-w-[44%] text-right text-sm font-bold leading-snug text-white sm:top-16 sm:text-xl">
                800 sq. yd. of living earth around a 200 sq. yd. cottage.
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-lg bg-[#0B2C1D]/90 px-3.5 py-2.5 text-right text-[11px] leading-relaxed text-white sm:text-xs">
                <strong>1,585+ avenue trees</strong> &amp; Mon–Fri estate care
                <br />
                <strong>₹12,499 / sq. yd.</strong> First-30 launch land rate
              </div>
            </div>

            {/* Left Layer: City Weekend Loop */}
            <div
              className="absolute inset-y-0 left-0 z-[2] overflow-hidden border-r-2 border-white"
              style={{ width: `${splitPct}%` }}
            >
              <div className="relative h-full" style={{ width: `${cardWidth}px` }}>
                <Image
                  src={leftImage || "/media/nandana/hero-entrance.jpg"}
                  alt="Muted city weekend contrast"
                  fill
                  unoptimized
                  className="object-cover opacity-35 grayscale brightness-[1.18] contrast-[0.82]"
                />
                <div className="absolute inset-0 bg-[#EBEEF0]/80" aria-hidden="true" />
                <span className="absolute left-4 top-4 rounded-md bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#101C16]">
                  The City Weekend Loop
                </span>
                <div className="absolute left-4 top-14 max-w-[44%] text-sm font-bold leading-snug text-[#101C16] sm:top-16 sm:text-xl">
                  ₹30 Lakhs in 10 years on crowded resorts you never own.
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-lg bg-white/95 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#101C16] sm:text-xs">
                  <strong>15 resorts/yr × ₹20,000:</strong> ₹3L/year gone every year.
                  <br />
                  <strong>₹2 Cr Gachibowli flat:</strong> 0 sq. ft. of freehold earth.
                </div>
              </div>
            </div>

            {/* Drag Handle */}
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
              className="absolute top-1/2 z-[5] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B71A2] bg-white text-sm font-bold text-[#0B71A2] shadow-[0_6px_20px_rgba(16,28,22,0.22)]"
            >
              ↔
            </div>
          </div>

          {/* 3-Row Sensory Ledger */}
          <div className="rounded-2xl border border-[#12432E]/25 bg-white p-5 sm:p-6">
            <div className="border-b border-[#12432E]/12 pb-3.5">
              <div className="mb-1 text-xs font-bold text-[#07547A]">Air &amp; Quiet</div>
              <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.air}</p>
            </div>
            <div className="border-b border-[#12432E]/12 py-3.5">
              <div className="mb-1 text-xs font-bold text-[#12432E]">Ground &amp; Wellbeing</div>
              <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.ground}</p>
            </div>
            <div className="pt-3.5">
              <div className="mb-1 text-xs font-bold text-[#07547A]">Space &amp; Privacy</div>
              <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.space}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
