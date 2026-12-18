"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Leaf, Shield, Wind } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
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
          modeLabel: "Friday 6 PM · City Loop",
          modeTone: "text-[#4A5F54]",
          air: "Recirculated AC air, evening traffic hum, and ₹20,000+ resort weekends you never own.",
          ground: "Elevators, basement parking, and tiled floors from Monday through Friday.",
          space: "Crowded city lanes, shared walls, and zero personal open earth.",
        }
      : splitPct > 25
        ? {
            modeLabel: "Saturday 7 AM · Stepping In",
            modeTone: "text-[#07547A]",
            air: "Turning off NH-44 into Eadulapally—windows roll down as fresh breeze replaces city noise.",
            ground:
              "Stepping barefoot onto cool morning soil and grass—a grounding habit for families.",
            space: "Approx. 4 cottages per acre across a 60-acre walled estate—room to breathe.",
          }
        : {
            modeLabel: "Sunday 9 AM · Golden Calm",
            modeTone: "text-[#12432E]",
            air: "Unfiltered countryside morning air under 1,585+ planned avenue trees and open sky.",
            ground:
              "800 sq. yd. of freehold living earth for barefoot play, kitchen gardens & native dairy.",
            space:
              "Your own private weekend sanctuary with Mon–Fri estate care and Swiggy minutes away.",
          };

  const nandanaShare = Math.round(100 - splitPct);

  return (
    <section
      id="city-loop"
      data-cms-section="city_loop"
      className="border-t border-[#12432E]/15 bg-[#FAF8F4] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#07547A]">
              Drag to Compare · City Loop vs. Living Earth
            </p>
            <h2 className="mt-1.5 font-[family-name:var(--font-cormorant)] text-[clamp(1.85rem,3.4vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#101C16]">
              The City Weekend Loop vs. Nandana Living Canopy
            </h2>
          </div>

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
                className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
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

        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1.28fr_0.72fr]">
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
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[#12432E]/25 shadow-[0_12px_32px_rgba(16,28,22,0.06)] touch-pan-y"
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
                    "linear-gradient(135deg, rgba(12,46,31,0.44) 0%, rgba(18,67,46,0.72) 100%)",
                }}
              />
              <span className="absolute right-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0B2C1D] sm:right-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[11px]">
                Nandana · 60 Acres
              </span>
              <div className="absolute right-3 top-12 max-w-[46%] text-right text-xs font-bold leading-snug text-white sm:right-4 sm:top-16 sm:text-xl">
                800 sq. yd. of living earth around a 200 sq. yd. cottage.
              </div>
              <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-[#0B2C1D]/92 px-3 py-2 text-right text-[10px] leading-relaxed text-white sm:bottom-3.5 sm:left-3.5 sm:right-3.5 sm:px-3.5 sm:py-2.5 sm:text-xs">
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
                <div className="absolute inset-0 bg-[#EBEEF0]/82" aria-hidden="true" />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#101C16] sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[11px]">
                  The City Weekend Loop
                </span>
                <div className="absolute left-3 top-12 max-w-[46%] text-xs font-bold leading-snug text-[#101C16] sm:left-4 sm:top-16 sm:text-xl">
                  ₹30 Lakhs in 10 years on crowded resorts you never own.
                </div>
                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/95 px-3 py-2 text-[10px] leading-relaxed text-[#101C16] sm:bottom-3.5 sm:left-3.5 sm:right-3.5 sm:px-3.5 sm:py-2.5 sm:text-xs">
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
          <div className="flex flex-col justify-between rounded-2xl border border-[#12432E]/20 bg-white p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#12432E]/12 pb-3">
                <span className={`text-xs font-bold ${sense.modeTone}`}>{sense.modeLabel}</span>
                <span className="rounded-full bg-[#EFF5F0] px-2.5 py-0.5 text-[11px] font-bold text-[#12432E] tabular-nums">
                  {nandanaShare}% Living Canopy
                </span>
              </div>

              <div className="border-b border-[#12432E]/12 py-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#07547A]">
                  <Wind className="h-3.5 w-3.5" />
                  Air &amp; Quiet
                </div>
                <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.air}</p>
              </div>

              <div className="border-b border-[#12432E]/12 py-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#12432E]">
                  <Leaf className="h-3.5 w-3.5" />
                  Ground &amp; Wellbeing
                </div>
                <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.ground}</p>
              </div>

              <div className="pt-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#07547A]">
                  <Shield className="h-3.5 w-3.5" />
                  Space &amp; Privacy
                </div>
                <p className="m-0 text-sm leading-relaxed text-[#283B32]">{sense.space}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToBooking("city_loop_sensory")}
              className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#12432E]/20 bg-[#FAF8F4] px-4 py-2 text-xs font-bold text-[#0B2C1D] transition-colors hover:border-[#12432E] hover:bg-[#EFF5F0]"
            >
              Experience This Saturday in Person
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
