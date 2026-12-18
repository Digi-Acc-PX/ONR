"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { nandanaTrack } from "@/lib/nandana/telemetry";

const BUDGET_PRESETS = [
  { label: "₹1.25 Cr · Land", value: 1.25 },
  { label: "₹2.50 Cr · Cottage", value: 2.5 },
  { label: "₹3.75 Cr · Row Villa", value: 3.75 },
  { label: "₹5.00 Cr · City Villa", value: 5.0 },
];

export function BudgetDealRealizer() {
  const { setSelectedPlotSummary, setSelectedTier, scrollToBooking } = useNandanaExperience();
  const [budgetCr, setBudgetCr] = useState<number>(5.0);
  const [plotSize, setPlotSize] = useState<"1000" | "666">("1000");

  const isSignature = plotSize === "1000";
  const plotSqYd = isSignature ? 1000 : 666.66;
  const earthSqYd = isSignature ? 800 : 533;
  const cottageSqYd = isSignature ? 200 : 133;
  const landCostCr = isSignature ? 1.25 : 0.8333;
  const phase4SavingsL = isSignature ? "₹25.01 Lakhs" : "₹16.67 Lakhs";

  const estCottageCr = isSignature ? 1.0 : 0.75;
  const turnkeyTotalCr = landCostCr + estCottageCr;
  const liquidRetainedCr = Math.max(0, budgetCr - turnkeyTotalCr);
  const landOnlyRetainedCr = Math.max(0, budgetCr - landCostCr);

  let cityTitle = "1 Villa · ~280 sq. yd.";
  let cityDensity = "10–14+ Homes / Acre";
  let citySqYd = 280;
  let cityDetail =
    "High-density layout (~10–14+ homes/acre), narrow paved setbacks, zero room for orchards.";
  let cityBlocks = 12;

  if (budgetCr < 2.25) {
    cityTitle = "High-Rise 3BHK Flat";
    cityDensity = "80–120 Families / Acre";
    citySqYd = 45;
    cityDetail =
      "Shared elevators, concrete balcony, zero personal soil, ~80–120 families per acre.";
    cityBlocks = 18;
  } else if (budgetCr < 3.75) {
    cityTitle = "Compact Entry Row Villa";
    cityDensity = "14–18 Homes / Acre";
    citySqYd = 200;
    cityDetail = "Tight setbacks (~180–220 sq. yd. land), dense neighbourhood, daily city traffic.";
    cityBlocks = 15;
  }

  let nandanaTitle = "";
  let nandanaDetail = "";

  if (budgetCr < turnkeyTotalCr) {
    nandanaTitle = `Full ${plotSqYd.toLocaleString("en-IN")} sq. yd. Freehold Parcel`;
    nandanaDetail = `~₹${landCostCr.toFixed(2)} Cr at inaugural ₹12,499/sq. yd. (first 30 plots) — leaving ~₹${landOnlyRetainedCr.toFixed(2)} Cr toward your optional cottage whenever you choose.`;
  } else {
    nandanaTitle = `${plotSqYd.toLocaleString("en-IN")} sq. yd. + Cottage + ~₹${liquidRetainedCr.toFixed(2)} Cr Left`;
    nandanaDetail = `~₹${landCostCr.toFixed(2)} Cr secures your ${plotSqYd.toLocaleString("en-IN")} sq. yd. earth—leaving capital for an optional ~20% cottage & ~₹${liquidRetainedCr.toFixed(2)} Cr liquid.`;
  }

  const cityFootprintPct = Math.round((citySqYd / 1000) * 100);
  const nandanaFootprintPct = Math.round((plotSqYd / 1000) * 100);

  const handleBudgetChange = (next: number) => {
    setBudgetCr(next);
    nandanaTrack("InteractiveIntent", {
      action: "budget_slider_change",
      budget_cr: next,
      plot_size: plotSize,
    });
  };

  const handleLockSheet = () => {
    setSelectedTier(isSignature ? "signature_1000" : "mid_666");
    setSelectedPlotSummary(
      isSignature
        ? "1,000 sq. yd. (~₹1.25 Cr Plot · First 30 Rate)"
        : "666.66 sq. yd. (~₹83.33 L Plot · First 30 Rate)"
    );
    scrollToBooking("deal_lock_sheet");
  };

  return (
    <section
      id="value"
      className="border-t border-[#12432E]/15 bg-[#EFF5F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
              See the Deal for Yourself
            </p>
            <h2 className="mt-1.5 max-w-[21ch] font-[family-name:var(--font-cormorant)] text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.015em] text-[#101C16]">
              Why families rethink a ₹5 Cr city villa{" "}
              <span className="italic text-[#12432E]">after seeing ~4 cottages per acre.</span>
            </h2>
          </div>

          {/* Plot Size Selector */}
          <div
            className="inline-flex rounded-xl border border-[#12432E]/20 bg-white p-1"
            role="group"
            aria-label="Choose Nandana plot size"
          >
            <button
              type="button"
              onClick={() => setPlotSize("1000")}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isSignature
                  ? "bg-[#12432E] text-white"
                  : "text-[#283B32] hover:bg-[#EFF5F0]"
              }`}
            >
              1,000 sq. yd. (~₹1.25 Cr)
            </button>
            <button
              type="button"
              onClick={() => setPlotSize("666")}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                !isSignature
                  ? "bg-[#12432E] text-white"
                  : "text-[#283B32] hover:bg-[#EFF5F0]"
              }`}
            >
              666.66 sq. yd. (~₹83.33 L)
            </button>
          </div>
        </div>

        {/* Interactive Budget Controls */}
        <div className="mt-5 rounded-2xl border border-[#12432E]/20 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4A5F54]">
                Slide or Tap Your Budget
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
                onChange={(e) => handleBudgetChange(parseFloat(e.target.value))}
                aria-label="Budget slider in Crores"
                className="h-2 w-full cursor-pointer accent-[#12432E]"
              />
              <div className="mt-1.5 flex justify-between text-xs font-semibold text-[#4A5F54] tabular-nums">
                <span>₹1.25 Cr</span>
                <span>₹3.00 Cr</span>
                <span>₹5.50 Cr</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLockSheet}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B71A2] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#07547A]"
            >
              Lock First-30 Cost Sheet
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Budget Presets */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#12432E]/10 pt-3.5">
            {BUDGET_PRESETS.map((preset) => {
              const active = Math.abs(budgetCr - preset.value) < 0.01;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleBudgetChange(preset.value)}
                  className={`min-h-[36px] rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#0B71A2] bg-[#EBF5FA] text-[#07547A]"
                      : "border-[#12432E]/15 bg-[#FAF8F4] text-[#283B32] hover:border-[#0B71A2]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {/* City Villa Comparison Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#12432E]/20 bg-white">
            <div className="relative flex aspect-video flex-col justify-between bg-[#E8ECEA] p-4 sm:p-5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-[#4A5F54]">
                <span>Density Reality</span>
                <span className="rounded bg-white/90 px-2 py-0.5 text-[#101C16]">
                  {cityDensity}
                </span>
              </div>

              <div
                className="grid grid-cols-6 gap-1.5 py-2"
                aria-hidden="true"
              >
                {Array.from({ length: cityBlocks }).map((_, i) => (
                  <div key={i} className="h-6 rounded-[2px] border border-[#8A9690] bg-[#AEB8B3]" />
                ))}
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[11px] font-semibold text-[#283B32]">
                  <span>Land Share vs. 1,000 sq. yd.</span>
                  <span className="tabular-nums">~{citySqYd} sq. yd.</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full bg-[#64748B] transition-all duration-300"
                    style={{ width: `${Math.max(8, cityFootprintPct)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#4A5F54]">
                  Typical West Hyderabad Option
                </div>
                <div className="mt-1 font-[family-name:var(--font-cormorant)] text-[1.75rem] font-semibold leading-tight text-[#101C16]">
                  {cityTitle}
                </div>
                <p className="mt-2 m-0 text-sm leading-relaxed text-[#283B32]">{cityDetail}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#12432E]/10 pt-3.5 text-xs">
                <div>
                  <span className="block text-[#4A5F54]">Personal Open Earth</span>
                  <strong className="text-[#101C16]">Minimal / Paved</strong>
                </div>
                <div>
                  <span className="block text-[#4A5F54]">Capital Left Liquid</span>
                  <strong className="text-[#101C16]">₹0 Cr</strong>
                </div>
              </div>
            </div>
          </div>

          {/* NANDANA Comparison Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#12432E] bg-white shadow-[0_12px_32px_rgba(18,67,46,0.08)]">
            <div className="relative aspect-video overflow-hidden bg-[#F3EFE7]">
              <Image
                src="/media/nandana/plot-top-view-1000.jpg"
                alt="NANDANA 1,000 sq. yd. 80/20 living earth layout"
                fill
                unoptimized
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B2C1D]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 z-[3] flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#FAF8F4]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#0B2C1D]">
                  ~4 Cottages / Acre · 80% Living Earth
                </span>
                <span className="rounded-md bg-[#12432E] px-2.5 py-1 text-[11px] font-bold text-white tabular-nums">
                  Save {phase4SavingsL} vs. Phase 4
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#12432E]">
                  NANDANA · Inaugural ₹12,499/sq. yd. (First 30 Plots)
                </div>
                <div className="mt-1 font-[family-name:var(--font-cormorant)] text-[1.75rem] font-semibold leading-tight text-[#0B2C1D]">
                  {nandanaTitle}
                </div>
                <p className="mt-2 m-0 text-sm leading-relaxed text-[#101C16]">{nandanaDetail}</p>

                {/* Proportional 80/20 Bar */}
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-[11px] font-semibold text-[#12432E]">
                    <span>80% Open Earth ({earthSqYd} sq. yd.)</span>
                    <span>20% Optional Cottage ({cottageSqYd} sq. yd.)</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#DFECE3]">
                    <div
                      className="h-full bg-[#12432E] transition-all duration-300"
                      style={{ width: `${Math.round(nandanaFootprintPct * 0.8)}%` }}
                    />
                    <div
                      className="h-full bg-[#D3922A] transition-all duration-300"
                      style={{ width: `${Math.round(nandanaFootprintPct * 0.2)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#12432E]/10 pt-3.5 text-xs">
                <div className="flex items-center gap-1.5 text-[#0B2C1D]">
                  <Check className="h-3.5 w-3.5 text-[#12432E]" />
                  <span>
                    <strong>{earthSqYd} sq. yd.</strong> Living Soil
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#0B2C1D]">
                  <Check className="h-3.5 w-3.5 text-[#12432E]" />
                  <span>
                    <strong>Mon–Fri</strong> Estate Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
