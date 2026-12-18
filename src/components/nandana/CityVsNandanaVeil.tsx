"use client";

import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function CityVsNandanaVeil() {
  const [splitPct, setSplitPct] = useState(48);

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-[#1B7A58]">Slide to Compare</p>
          <h3 className="font-[family-name:var(--font-exo2)] text-xl font-semibold text-[#20272B] sm:text-2xl">
            The City Weekend Loop vs. Nandana Living Canopy
          </h3>
        </div>
        <p className="text-xs text-[#4B5866]">Drag the handle left or right</p>
      </div>

      <div className="relative h-[320px] select-none overflow-hidden rounded-2xl border border-[#E6D9D0] bg-[#223037] sm:h-[400px]">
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
        <div className="absolute inset-y-0 right-0 flex max-w-sm flex-col justify-between p-6 text-right text-white sm:p-8">
          <div>
            <span className="inline-block rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#1B7A58]">
              Nandana · 60 Acres
            </span>
            <p className="mt-3 font-[family-name:var(--font-exo2)] text-2xl font-semibold leading-snug sm:text-3xl">
              800 sq. yd. of living earth around a 200 sq. yd. cottage.
            </p>
          </div>
          <div className="rounded-xl border border-white/20 bg-[#20272B]/80 p-3.5 text-xs text-white/90">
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
          <div className="absolute inset-y-0 left-0 flex max-w-sm flex-col justify-between p-6 text-[#20272B] sm:p-8">
            <div>
              <span className="inline-block rounded-md border border-[#E6E8EB] bg-white px-3 py-1 text-xs font-semibold text-[#4B5866]">
                The City Weekend Loop
              </span>
              <p className="mt-3 font-[family-name:var(--font-exo2)] text-2xl font-semibold leading-snug sm:text-3xl">
                ₹30 Lakhs in 10 years on crowded resorts you never own.
              </p>
            </div>
            <div className="rounded-xl border border-[#E6E8EB] bg-white/95 p-3.5 text-xs text-[#4B5866]">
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
    </div>
  );
}
