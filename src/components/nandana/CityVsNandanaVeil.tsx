"use client";

import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";

const PRESETS = [
  { label: "Friday 6 PM · City Rush", split: 78 },
  { label: "Saturday 7 AM · Stepping In", split: 34 },
  { label: "Sunday 9 AM · Golden Calm", split: 10 },
];

export function CityVsNandanaVeil() {
  const [splitPct, setSplitPct] = useState(34);

  const senseAir =
    splitPct > 60
      ? "Recirculated AC air, evening traffic hum, and fluorescent glare after a long week."
      : splitPct > 22
      ? "Turning off NH-44 into Eadulapally—windows roll down as fresh breeze replaces city noise."
      : "Pure countryside morning air framed by 1,585+ avenue trees, birdsong, and open sky.";

  const senseGround =
    splitPct > 60
      ? "Elevators, basement parking, and tiled floors from Monday through Friday."
      : splitPct > 22
      ? "Stepping barefoot onto cool morning soil and grass—a grounding habit for families."
      : "Barefoot garden walks, warm filter coffee outdoors, and children playing on real grass.";

  const senseSpace =
    splitPct > 60
      ? "Shared walls, crowded balconies, and weekend plans stuck in mall or resort queues."
      : splitPct > 22
      ? "Approx. 4 cottages per acre across a 60-acre walled estate—room to breathe."
      : "80% open living earth on your own parcel—completely private, completely unhurried.";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-medium text-[#1B7A58]">Slide or Tap to Feel the Shift</p>
          <h3 className="font-[family-name:var(--font-exo2)] text-xl font-semibold text-[#20272B] sm:text-2xl">
            The City Weekend Loop vs. Nandana Living Canopy
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const active = Math.abs(splitPct - preset.split) <= 4;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSplitPct(preset.split)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#0B71A2] bg-[#0B71A2] text-white"
                    : "border-[#E6E8EB] bg-[#F6F7F9] text-[#20272B] hover:border-[#0B71A2]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="relative h-[320px] select-none overflow-hidden rounded-2xl border border-[#E6D9D0] bg-[#223037] sm:h-[380px] lg:col-span-7">
          {/* Right / Underlying Layer: Nandana Canopy */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/nandana/single-plot-1000-concept.jpg"
            alt="Nandana 1,000 sq. yd. open green living canopy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(270deg, rgba(27,122,88,0.84) 0%, rgba(32,39,43,0.45) 55%, rgba(32,39,43,0.15) 100%)",
            }}
          />
          <div className="absolute inset-y-0 right-0 flex max-w-sm flex-col justify-between p-6 text-right text-white">
            <div>
              <span className="inline-block rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#1B7A58]">
                Nandana · 60 Acres
              </span>
              <p className="mt-3 font-[family-name:var(--font-exo2)] text-xl font-semibold leading-snug sm:text-2xl">
                800 sq. yd. of living earth around a 200 sq. yd. cottage.
              </p>
            </div>
            <div className="rounded-xl border border-white/20 bg-[#20272B]/80 p-3 text-xs text-white/90">
              <p>
                <strong>1,585+ avenue trees</strong> &amp; Mon–Fri estate care
              </p>
              <p className="mt-1">
                <strong>₹12,499 / sq. yd.</strong> First-30 launch land rate
              </p>
            </div>
          </div>

          {/* Left / Clipped Layer: City Concrete Loop */}
          <div
            className="absolute inset-0 overflow-hidden bg-[#E6E8EB]"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/nandana/hero-entrance.jpg"
              alt="City weekend contrast"
              className="h-full w-full object-cover opacity-35 grayscale"
            />
            <div className="absolute inset-0 bg-[#E6E8EB]/75" />
            <div className="absolute inset-y-0 left-0 flex max-w-sm flex-col justify-between p-6 text-[#20272B]">
              <div>
                <span className="inline-block rounded-md border border-[#E6E8EB] bg-white px-3 py-1 text-xs font-semibold text-[#4B5866]">
                  The City Weekend Loop
                </span>
                <p className="mt-3 font-[family-name:var(--font-exo2)] text-xl font-semibold leading-snug sm:text-2xl">
                  ₹30 Lakhs in 10 years on crowded resorts you never own.
                </p>
              </div>
              <div className="rounded-xl border border-[#E6E8EB] bg-white/95 p-3 text-xs text-[#4B5866]">
                <p>
                  <strong className="text-[#20272B]">15 resorts/yr × ₹20,000:</strong> ₹3L/year gone
                  every year.
                </p>
                <p className="mt-1">
                  <strong className="text-[#20272B]">₹2 Cr Gachibowli flat:</strong> 0 sq. ft. of
                  freehold earth.
                </p>
              </div>
            </div>
          </div>

          {/* Vertical Divider Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B71A2] bg-white text-[#0B71A2] shadow-md">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          <input
            type="range"
            min={8}
            max={92}
            value={splitPct}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Slide to compare City Weekend Loop with Nandana 60-acre living canopy"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* Sensory Ledger */}
        <div className="space-y-4 rounded-2xl border border-[#E6E8EB] bg-[#F6F7F9] p-5 sm:p-6 lg:col-span-5">
          <div className="border-b border-[#E6E8EB] pb-4">
            <div className="text-xs font-semibold text-[#0B71A2]">Air &amp; Quiet</div>
            <p className="mt-1 text-sm leading-relaxed text-[#20272B]">{senseAir}</p>
          </div>
          <div className="border-b border-[#E6E8EB] pb-4">
            <div className="text-xs font-semibold text-[#1B7A58]">Ground &amp; Wellbeing</div>
            <p className="mt-1 text-sm leading-relaxed text-[#20272B]">{senseGround}</p>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#0B71A2]">Space &amp; Privacy</div>
            <p className="mt-1 text-sm leading-relaxed text-[#20272B]">{senseSpace}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
