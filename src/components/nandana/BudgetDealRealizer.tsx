"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useNandanaExperience } from "./NandanaExperienceContext";
import { bodyText, btnPrimary, h2, h3, sectionPad, wrap } from "./ui";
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

  if (budgetCr < 2.25) {
    cityTitle = "High-Rise 3BHK Flat";
    cityDensity = "80–120 Families / Acre";
    citySqYd = 45;
    cityDetail =
      "Shared elevators, concrete balcony, zero personal soil, ~80–120 families per acre.";
  } else if (budgetCr < 3.75) {
    cityTitle = "Compact Entry Row Villa";
    cityDensity = "14–18 Homes / Acre";
    citySqYd = 200;
    cityDetail = "Tight setbacks (~180–220 sq. yd. land), dense neighbourhood, daily city traffic.";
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

  const segment = (active: boolean) =>
    `min-h-[44px] rounded-xl px-2 text-xs font-semibold transition-colors sm:rounded-full sm:px-4 sm:text-[13px] ${
      active ? "bg-[#12432E] text-white" : "text-[#3C4C43] hover:bg-[#14231B]/5"
    }`;
  const segmentRow =
    "grid grid-cols-2 gap-1 rounded-2xl border border-[#14231B]/15 p-1 sm:flex sm:rounded-full";

  return (
    <section id="value" className={`bg-[#F8F8F4] ${sectionPad}`}>
      <div className={wrap}>
        <h2 className={`max-w-[26ch] ${h2}`}>
          Why families rethink a ₹5 Cr city villa after seeing ~4 cottages per acre.
        </h2>

        <div className="mt-8 flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:w-auto">
            <p className="mb-2 text-sm font-semibold text-[#14231B]">Tap Your Budget</p>
            <div className={segmentRow} role="group" aria-label="Budget">
              {BUDGET_PRESETS.map((preset) => {
                const active = Math.abs(budgetCr - preset.value) < 0.01;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleBudgetChange(preset.value)}
                    className={segment(active)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={`w-full lg:w-auto ${segmentRow} lg:self-end`} role="group" aria-label="Choose Nandana plot size">
            <button type="button" aria-pressed={isSignature} onClick={() => setPlotSize("1000")} className={segment(isSignature)}>
              1,000 sq. yd. (~₹1.25 Cr)
            </button>
            <button type="button" aria-pressed={!isSignature} onClick={() => setPlotSize("666")} className={segment(!isSignature)}>
              666.66 sq. yd. (~₹83.33 L)
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2" aria-live="polite">
          {/* City option: its land drawn to scale against 1,000 sq. yd. */}
          <div className="flex flex-col rounded-2xl border border-[#14231B]/15 p-5 sm:p-7">
            <div className="flex aspect-video items-center justify-center gap-5">
              <div className="relative aspect-square h-full max-h-full rounded-lg border border-dashed border-[#14231B]/35">
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 rounded-bl-lg bg-[#7D8A84] transition-all duration-300"
                  style={{
                    width: `${Math.sqrt(citySqYd / 1000) * 100}%`,
                    height: `${Math.sqrt(citySqYd / 1000) * 100}%`,
                  }}
                />
              </div>
              <div className="text-[13px] leading-relaxed text-[#5A6A61]">
                <p className="text-base font-semibold text-[#14231B]">~{citySqYd} sq. yd.</p>
                <p>Land Share vs. 1,000 sq. yd.</p>
                <p className="mt-2">{cityDensity}</p>
              </div>
            </div>

            <p className="mt-6 text-sm font-semibold text-[#5A6A61]">Typical West Hyderabad Option</p>
            <h3 className={`mt-1 ${h3}`}>{cityTitle}</h3>
            <p className={`mt-2 ${bodyText}`}>{cityDetail}</p>
            <dl className="mt-auto grid grid-cols-2 gap-3 pt-5 text-[13px]">
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">Personal Open Earth</dt>
                <dd className="font-semibold text-[#14231B]">Minimal / Paved</dd>
              </div>
              <div className="border-t border-[#14231B]/12 pt-3">
                <dt className="text-[#5A6A61]">Capital Left Liquid</dt>
                <dd className="font-semibold text-[#14231B]">₹0 Cr</dd>
              </div>
            </dl>
          </div>

          {/* NANDANA */}
          <div className="flex flex-col rounded-2xl bg-[#12432E] p-5 text-white sm:p-7">
            <div className="relative aspect-video overflow-hidden rounded-xl">
              <Image
                src="/media/nandana/plot-top-view-1000.jpg"
                alt="NANDANA 1,000 sq. yd. 80/20 living earth layout"
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <p className="mt-6 text-sm font-semibold text-white/75">
              NANDANA · Inaugural ₹12,499/sq. yd. (First 30 Plots)
            </p>
            <h3 className="mt-1 text-[clamp(1.55rem,2.2vw,2rem)] font-semibold leading-[1.15] text-white">
              {nandanaTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90">{nandanaDetail}</p>

            <div className="mt-auto pt-5">
              <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-xs text-white/85">
                <span>80% Open Earth ({earthSqYd} sq. yd.)</span>
                <span>20% Optional Cottage ({cottageSqYd} sq. yd.)</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full bg-white transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.8)}%` }} />
                <div className="h-full bg-[#D3922A] transition-all duration-300" style={{ width: `${Math.round(nandanaFootprintPct * 0.2)}%` }} />
              </div>
              <p className="mt-4 border-t border-white/20 pt-3 text-[13px] text-white/90">
                Save {phase4SavingsL} vs. Phase 4. Mon–Fri Estate Care.
              </p>
            </div>
          </div>
        </div>

        <button type="button" onClick={handleLockSheet} className={`mt-8 w-full sm:w-auto ${btnPrimary}`}>
          Lock First-30 Cost Sheet
        </button>
      </div>
    </section>
  );
}
