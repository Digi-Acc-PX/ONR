"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

export function BudgetDealRealizer() {
  const { scrollToBooking } = useNandanaExperience();
  const [budgetCr, setBudgetCr] = useState<number>(5);

  let cityOutcome = "1 Villa · ~280 sq. yd.";
  let cityDetail =
    "High-density layout (~10–14+ homes/acre), narrow paved setbacks, zero room for orchards.";
  let nandanaOutcome = "";
  let nandanaDetail = "";

  if (budgetCr < 2.25) {
    cityOutcome = "High-Rise 3BHK Flat";
    cityDetail =
      "Shared elevators, concrete balcony, zero personal soil, ~80–120 families per acre.";
    nandanaOutcome = "Full 1,000 sq. yd. Land Parcel";
    nandanaDetail =
      "~₹1.25 Cr at inaugural ₹12,499/sq. yd. (first 30 plots) — ~4 cottages/acre, build optional cottage later.";
  } else if (budgetCr < 3.75) {
    cityOutcome = "Compact Entry Row Villa";
    cityDetail = "Tight setbacks (~180–220 sq. yd. land), dense neighbourhood, daily city traffic.";
    nandanaOutcome = "1,000 sq. yd. + Custom Cottage";
    nandanaDetail =
      "Own 1,000 sq. yd. of open earth (~₹1.25 Cr plot) plus room to build your optional cottage & garden.";
  } else {
    const saved = (budgetCr - 2.25).toFixed(2);
    nandanaOutcome = `1,000 sq. yd. + Cottage + ~₹${saved} Cr Left`;
    nandanaDetail = `~₹1.25 Cr secures a full 1,000 sq. yd. parcel—leaving generous capital for your optional cottage & ~₹${saved} Cr liquid.`;
  }

  return (
    <section
      id="value"
      className="border-t border-[#12432E]/15 bg-[#EFF5F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
          See the Deal for Yourself
        </p>
        <h2 className="mt-1.5 max-w-[21ch] font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
          Why families rethink a ₹5 Cr city villa{" "}
          <span className="italic text-[#12432E]">after seeing ~4 cottages per acre.</span>
        </h2>

        {/* Budget Slider Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#12432E]/25 bg-white p-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4A5F54]">
              Slide Your Budget
            </div>
            <div className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold text-[#0B2C1D] tabular-nums">
              ₹{budgetCr.toFixed(2)} Cr
            </div>
          </div>

          <div className="min-w-[220px] max-w-[420px] flex-1">
            <input
              type="range"
              min="1.25"
              max="5.5"
              step="0.25"
              value={budgetCr}
              onChange={(e) => {
                const next = parseFloat(e.target.value);
                setBudgetCr(next);
                nandanaTrack("InteractiveIntent", {
                  action: "budget_slider_change",
                  budget_cr: next,
                });
              }}
              aria-label="Budget slider in Crores"
              className="h-2 w-full cursor-pointer accent-[#12432E]"
            />
            <div className="mt-1 flex justify-between text-xs font-semibold text-[#4A5F54] tabular-nums">
              <span>₹1.25 Cr</span>
              <span>₹3.00 Cr</span>
              <span>₹5.50 Cr</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToBooking("deal_lock_sheet")}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0B71A2] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
          >
            Lock First-30 Cost Sheet &rarr;
          </button>
        </div>

        {/* Comparison Cards */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {/* City Villa Comparison Card */}
          <div className="overflow-hidden rounded-xl border border-[#12432E]/25 bg-white">
            <div
              className="relative grid aspect-video grid-cols-6 content-center gap-1.5 bg-[#E8ECEA] p-4"
              aria-hidden="true"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-7 border border-[#8A9690] bg-[#AEB8B3]" />
              ))}
              <span className="absolute bottom-2.5 left-2.5 z-[3] rounded-md bg-[#FAF8F4]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#101C16]">
                10–14+ Homes / Acre
              </span>
            </div>
            <div className="p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#4A5F54]">
                Typical West Hyderabad Gated Villa
              </div>
              <div className="mt-1 font-[family-name:var(--font-cormorant)] text-[1.7rem] font-semibold leading-tight text-[#101C16]">
                {cityOutcome}
              </div>
              <p className="mt-1.5 m-0 text-sm leading-relaxed text-[#283B32]">{cityDetail}</p>
            </div>
          </div>

          {/* NANDANA Comparison Card */}
          <div className="overflow-hidden rounded-xl border border-[#12432E] bg-white">
            <div className="relative aspect-video overflow-hidden bg-[#F3EFE7]">
              <Image
                src="/media/nandana/clubhouse-aerial.jpg"
                alt="60-acre low-density greenery at NANDANA"
                fill
                unoptimized
                className="object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 z-[3] rounded-md bg-[#FAF8F4]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0B2C1D]">
                ~4 Cottages / Acre · 80% Earth
              </span>
            </div>
            <div className="p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
                NANDANA · Inaugural ₹12,499/sq. yd. (First 30 Plots)
              </div>
              <div className="mt-1 font-[family-name:var(--font-cormorant)] text-[1.7rem] font-semibold leading-tight text-[#0B2C1D]">
                {nandanaOutcome}
              </div>
              <p className="mt-1.5 m-0 text-sm leading-relaxed text-[#101C16]">
                {nandanaDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
